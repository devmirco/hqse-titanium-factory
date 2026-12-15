import sqlite3, pathlib, unittest
SCHEMA=(pathlib.Path(__file__).resolve().parents[1]/'docs/schema-snapshot.sql').read_text()
class SchemaTests(unittest.TestCase):
    def setUp(self):
        self.db=sqlite3.connect(':memory:')
        self.db.execute('PRAGMA foreign_keys=ON')
        self.db.executescript(SCHEMA)
        self.db.execute("INSERT INTO cohorts(id,capacity,active,closes) VALUES(1,30,0,'2099-12-31')")
    def tearDown(self):
        self.db.close()
    def candidate(self,i):
        s='synthetic-'+str(i)
        self.db.execute("INSERT INTO sessions(id,test) VALUES(?,1)",(s,))
        self.db.execute("INSERT INTO applications(session_id,status) VALUES(?,'test')",(s,))
        return s
    def test_closed_cohort(self):
        s=self.candidate(0)
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute('INSERT INTO enrollments(session_id) VALUES(?)',(s,))
    def test_capacity_30(self):
        self.db.execute('UPDATE cohorts SET active=1')
        for i in range(30):
            self.db.execute('INSERT INTO enrollments(session_id) VALUES(?)',(self.candidate(i),))
        s=self.candidate(30)
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute('INSERT INTO enrollments(session_id) VALUES(?)',(s,))
        self.assertEqual(self.db.execute('SELECT COUNT(*) FROM enrollments').fetchone()[0],30)
    def test_all_24_installment_limits(self):
        for i in range(1,25):
            s=self.candidate(i)
            self.db.execute('INSERT INTO payment_requests(session_id,installments) VALUES(?,?)',(s,i))
        for i in (0,25,36,37):
            s=self.candidate(i+100)
            with self.assertRaises(sqlite3.IntegrityError):
                self.db.execute('INSERT INTO payment_requests(session_id,installments) VALUES(?,?)',(s,i))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute('UPDATE payment_requests SET installments=25')
    def test_mutex_exclusive_and_owner_release(self):
        self.db.execute("INSERT OR IGNORE INTO hqse_swarm_mutex(name) VALUES('mutation')")
        a=self.db.execute("UPDATE hqse_swarm_mutex SET holder='A' WHERE name='mutation' AND holder IS NULL")
        b=self.db.execute("UPDATE hqse_swarm_mutex SET holder='B' WHERE name='mutation' AND holder IS NULL")
        self.assertEqual((a.rowcount,b.rowcount),(1,0))
        self.assertEqual(self.db.execute("UPDATE hqse_swarm_mutex SET holder=NULL WHERE name='mutation' AND holder='B'").rowcount,0)
        self.assertEqual(self.db.execute("UPDATE hqse_swarm_mutex SET holder=NULL WHERE name='mutation' AND holder='A'").rowcount,1)
    def test_synthetic_payment_foreign_keys_and_cascade(self):
        s=self.candidate(901)
        sha='a'*64
        self.db.execute("INSERT INTO lab_contracts(session_id,sha,body,installments) VALUES(?,?,?,24)",(s,sha,'TEST'))
        self.db.execute("INSERT INTO hqse_lab_payment_cases(session_id,contract_sha,reference,installments) VALUES(?,?,?,24)",(s,sha,'HQSE-TEST-1'))
        self.db.execute("INSERT INTO hqse_lab_payment_receipts(session_id,contract_sha,sha,bytes) VALUES(?,?,?,?)",(s,sha,'b'*64,b'TEST'))
        self.db.execute("INSERT INTO hqse_lab_payment_events(session_id,contract_sha,kind) VALUES(?,?,'created')",(s,sha))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("INSERT INTO hqse_lab_payment_events(session_id,contract_sha,kind) VALUES(?,?,'created')",(s,sha))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("UPDATE hqse_lab_payment_receipts SET bytes=?",(b'x'*8193,))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("UPDATE hqse_lab_payment_cases SET status='real_confirmed'")
        self.db.execute("DELETE FROM sessions WHERE id=?",(s,))
        for table in ('hqse_lab_payment_cases','hqse_lab_payment_receipts','hqse_lab_payment_events'):
            self.assertEqual(self.db.execute('SELECT COUNT(*) FROM '+table).fetchone()[0],0)
    def test_conversion_metrics_distinguish_test_and_commercial(self):
        import json
        s=self.candidate(902)
        answers={k:'synthetic' for k in ('emotion_before','emotion_after','thought_before','goal','words_before','words_after','resources','people_after','hours','action_after')}
        self.db.execute("UPDATE sessions SET answers=? WHERE id=?",(json.dumps(answers),s))
        for _ in range(2):
            self.db.execute("INSERT OR IGNORE INTO hqse_funnel_touchpoints(session_id,kind) VALUES(?,'profile_generated')",(s,))
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM hqse_funnel_touchpoints WHERE session_id=?",(s,)).fetchone()[0],1)
        self.assertEqual(self.db.execute("SELECT sessions,answered_all,profile_generated,enrollment_recorded FROM hqse_funnel_current_metrics WHERE mode='test'").fetchone(),(1,1,1,0))
        self.assertEqual(self.db.execute("SELECT sessions,answered_all,profile_generated,enrollment_recorded FROM hqse_funnel_current_metrics WHERE mode='commercial'").fetchone(),(0,0,0,0))
        self.db.execute("DELETE FROM sessions WHERE id=?",(s,))
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM hqse_funnel_touchpoints").fetchone()[0],0)
    def test_expiring_viewer_grant_and_audit(self):
        token_hash='a'*64
        self.db.execute("INSERT INTO hqse_admin_view_grants(id,token_hash,expires_at) VALUES('fixture',?,unixepoch()+3600)",(token_hash,))
        query="SELECT id FROM hqse_admin_view_grants WHERE token_hash=? AND role='viewer' AND revoked_at IS NULL AND expires_at>unixepoch()"
        self.assertEqual(self.db.execute(query,(token_hash,)).fetchone(),('fixture',))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("INSERT INTO hqse_admin_view_grants(id,token_hash,role,expires_at) VALUES('bad',?,'writer',unixepoch()+3600)",('b'*64,))
        self.db.execute("INSERT INTO hqse_admin_view_audit(grant_id,kind) VALUES('fixture','summary_viewed')")
        self.db.execute("UPDATE hqse_admin_view_grants SET revoked_at=unixepoch() WHERE id='fixture'")
        self.assertIsNone(self.db.execute(query,(token_hash,)).fetchone())
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM hqse_admin_view_audit").fetchone()[0],1)
    def test_candidate_lab_isolated_immutable_and_cascade(self):
        s=self.candidate(903)
        values=(s,'HQSE-TEST-'+'A'*24,'future_application','5to10','to_verify','written')
        sql="INSERT INTO hqse_lab_applications(session_id,reference,request_kind,availability,requirements,contact_preference) VALUES(?,?,?,?,?,?)"
        self.db.execute(sql,values)
        self.assertEqual(self.db.execute("SELECT status FROM hqse_lab_applications WHERE session_id=?",(s,)).fetchone(),('submitted_test',))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("UPDATE hqse_lab_applications SET availability='over10' WHERE session_id=?",(s,))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("UPDATE sessions SET test=0 WHERE id=?",(s,))
        self.db.execute("UPDATE hqse_lab_applications SET status='withdrawn_test',withdrawn=CURRENT_TIMESTAMP WHERE session_id=?",(s,))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("UPDATE hqse_lab_applications SET status='submitted_test',withdrawn=NULL WHERE session_id=?",(s,))
        self.db.execute("INSERT INTO sessions(id,test) VALUES('commercial-fixture',0)")
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute(sql,('commercial-fixture','HQSE-TEST-'+'B'*24,'orientation','undecided','to_verify','undecided'))
        self.db.execute("DELETE FROM sessions WHERE id=?",(s,))
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM hqse_lab_applications").fetchone()[0],0)
    def test_dossier_integrity_requires_document_and_valid_grant(self):
        self.db.execute("INSERT INTO hqse_dossier_install_grants(id,token_hash,expires_at) VALUES('fixture',?,unixepoch()+3600)",('a'*64,))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("INSERT INTO hqse_dossier_integrity(kind,sha,size,parts,grant_id) VALUES('dossier',?,20,1,'fixture')",('b'*64,))
        self.db.execute("INSERT INTO documents(kind,sha,size) VALUES('dossier',?,20)",('b'*64,))
        self.db.execute("INSERT INTO document_chunks(kind,part,bytes) VALUES('dossier',0,?)",(b'x'*20,))
        self.db.execute("UPDATE hqse_dossier_install_grants SET used_at=unixepoch() WHERE id='fixture'")
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM hqse_dossier_install_grants WHERE id='fixture' AND used_at IS NULL AND revoked_at IS NULL AND expires_at>unixepoch()").fetchone()[0],0)
        self.db.execute("INSERT INTO hqse_dossier_integrity(kind,sha,size,parts,grant_id) VALUES('dossier',?,20,1,'fixture')",('b'*64,))
        self.db.execute("DELETE FROM documents WHERE kind='dossier'")
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM hqse_dossier_integrity").fetchone()[0],0)
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM document_chunks").fetchone()[0],0)
    def test_synthetic_review_atomic_audit_and_terminal_state(self):
        s=self.candidate(904)
        self.db.execute("INSERT INTO hqse_lab_applications(session_id,reference,request_kind,availability,requirements,contact_preference) VALUES(?,?,'orientation','5to10','to_verify','written')",(s,'HQSE-TEST-'+'C'*24))
        self.db.execute("INSERT INTO hqse_lab_review_grants(id,token_hash,expires_at) VALUES('reviewer',?,unixepoch()+3600)",('f'*64,))
        self.db.execute("INSERT INTO hqse_lab_candidate_reviews(session_id,state,revision,grant_id) VALUES(?,'needs_information',1,'reviewer')",(s,))
        self.db.execute("UPDATE hqse_lab_candidate_reviews SET state='reviewed',revision=2 WHERE session_id=?",(s,))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("UPDATE hqse_lab_candidate_reviews SET state='closed',revision=4 WHERE session_id=?",(s,))
        self.db.execute("UPDATE hqse_lab_candidate_reviews SET state='closed',revision=3 WHERE session_id=?",(s,))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("UPDATE hqse_lab_candidate_reviews SET state='reviewed',revision=4 WHERE session_id=?",(s,))
        self.assertEqual(self.db.execute("SELECT state FROM hqse_lab_review_events WHERE session_id=? ORDER BY revision",(s,)).fetchall(),[('needs_information',),('reviewed',),('closed',)])
        self.db.execute("DELETE FROM sessions WHERE id=?",(s,))
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM hqse_lab_review_events").fetchone()[0],0)
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM hqse_lab_candidate_reviews").fetchone()[0],0)
    def test_review_grant_revocation_and_withdrawal(self):
        s=self.candidate(905)
        self.db.execute("INSERT INTO hqse_lab_applications(session_id,reference,request_kind,availability,requirements,contact_preference) VALUES(?,?,'orientation','5to10','to_verify','written')",(s,'HQSE-TEST-'+'D'*24))
        self.db.execute("INSERT INTO hqse_lab_review_grants(id,token_hash,expires_at,revoked_at) VALUES('revoked',?,unixepoch()+3600,unixepoch())",('c'*64,))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("INSERT INTO hqse_lab_candidate_reviews(session_id,state,revision,grant_id) VALUES(?,'reviewed',1,'revoked')",(s,))
        self.db.execute("INSERT INTO hqse_lab_review_grants(id,token_hash,expires_at) VALUES('reviewer',?,unixepoch()+3600)",('d'*64,))
        self.db.execute("UPDATE hqse_lab_applications SET status='withdrawn_test',withdrawn=CURRENT_TIMESTAMP WHERE session_id=?",(s,))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("INSERT INTO hqse_lab_candidate_reviews(session_id,state,revision,grant_id) VALUES(?,'reviewed',1,'reviewer')",(s,))
if __name__=='__main__': unittest.main(verbosity=2)
