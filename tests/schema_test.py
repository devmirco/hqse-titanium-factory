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
    def lab_candidate(self,i):
        s='lab-conversion-'+str(i)
        self.db.execute("INSERT INTO sessions(id,test) VALUES(?,1)",(s,))
        self.db.execute("INSERT INTO hqse_lab_applications(session_id,reference,request_kind,availability,requirements,contact_preference) VALUES(?,?,'orientation','5to10','to_verify','written')",(s,'HQSE-TEST-'+format(i,'024X')))
        return s
    def hold_lab(self,s,i):
        self.db.execute("INSERT INTO hqse_lab_reservations(session_id,reference,expires_at) VALUES(?,?,unixepoch()+900)",(s,'HQSE-HOLD-'+format(i,'024X')))
    def test_lab_capacity_release_and_expiry(self):
        clock=[1800000000]
        self.db.create_function('unixepoch',0,lambda:clock[0])
        for i in range(30): self.hold_lab(self.lab_candidate(i),i)
        other=self.lab_candidate(30)
        with self.assertRaises(sqlite3.IntegrityError): self.hold_lab(other,30)
        self.db.execute("UPDATE hqse_lab_reservations SET state='released',released_at=unixepoch() WHERE session_id='lab-conversion-0'")
        self.hold_lab(other,30)
        clock[0]+=901
        self.hold_lab(self.lab_candidate(31),31)
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM hqse_lab_reservations WHERE state='held' AND expires_at>unixepoch()").fetchone()[0],1)
        with self.assertRaises(sqlite3.IntegrityError): self.hold_lab('lab-conversion-0',999)
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM enrollments").fetchone()[0],0)
    def test_lab_events_atomic_and_immutable(self):
        s=self.lab_candidate(50)
        self.hold_lab(s,50)
        self.db.execute("INSERT INTO hqse_lab_message_intents(session_id,kind,event_key) VALUES(?,'application_received','application_received') ON CONFLICT(session_id,event_key) DO NOTHING",(s,))
        self.db.execute("UPDATE hqse_lab_applications SET status='withdrawn_test',withdrawn=CURRENT_TIMESTAMP WHERE session_id=?",(s,))
        self.assertEqual(self.db.execute("SELECT state FROM hqse_lab_reservations WHERE session_id=?",(s,)).fetchone()[0],'released')
        self.assertEqual(self.db.execute("SELECT kind,status FROM hqse_lab_message_intents WHERE session_id=? ORDER BY kind",(s,)).fetchall(),[('application_received','simulation_only'),('withdrawal_received','simulation_only')])
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM email_outbox").fetchone()[0],0)
        with self.assertRaises(sqlite3.IntegrityError): self.db.execute("UPDATE hqse_lab_reservations SET state='held',released_at=NULL WHERE session_id=?",(s,))
        with self.assertRaises(sqlite3.IntegrityError): self.db.execute("UPDATE hqse_lab_message_intents SET status='sent' WHERE session_id=?",(s,))
        self.db.execute("DELETE FROM sessions WHERE id=?",(s,))
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM hqse_lab_message_intents").fetchone()[0],0)
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM hqse_lab_reservations").fetchone()[0],0)
    def test_lab_31_concurrent_writers(self):
        import concurrent.futures, tempfile, threading
        with tempfile.TemporaryDirectory() as tmp:
            path=str(pathlib.Path(tmp)/'race.db')
            db=sqlite3.connect(path)
            db.execute('PRAGMA foreign_keys=ON')
            db.execute('PRAGMA journal_mode=WAL')
            db.executescript(SCHEMA)
            db.execute("INSERT INTO cohorts(id,capacity,active) VALUES(1,30,0)")
            for i in range(31):
                s='race-'+str(i)
                db.execute("INSERT INTO sessions(id,test) VALUES(?,1)",(s,))
                db.execute("INSERT INTO hqse_lab_applications(session_id,reference,request_kind,availability,requirements,contact_preference) VALUES(?,?,'orientation','5to10','to_verify','written')",(s,'HQSE-TEST-'+format(i,'024X')))
            db.commit()
            barrier=threading.Barrier(31)
            def attempt(i):
                cx=sqlite3.connect(path,timeout=20)
                cx.execute('PRAGMA foreign_keys=ON')
                try:
                    barrier.wait(timeout=20)
                    cx.execute("INSERT INTO hqse_lab_reservations(session_id,reference,expires_at) SELECT ?,?,unixepoch()+900 WHERE (SELECT COUNT(*) FROM hqse_lab_reservations WHERE state='held' AND expires_at>unixepoch())<30",('race-'+str(i),'HQSE-HOLD-'+format(i,'024X')))
                    cx.commit()
                    return cx.execute("SELECT COUNT(*) FROM hqse_lab_reservations WHERE session_id=?",('race-'+str(i),)).fetchone()[0]
                finally: cx.close()
            with concurrent.futures.ThreadPoolExecutor(max_workers=31) as pool:
                self.assertEqual(sum(pool.map(attempt,range(31))),30)
            self.assertEqual(db.execute("SELECT COUNT(*) FROM enrollments").fetchone()[0],0)
            db.close()

    def test_relationship_consent_preview_and_withdrawal(self):
        s=self.lab_candidate(501)
        self.db.execute("INSERT INTO hqse_lab_relationship(session_id,channel,notice_version) VALUES(?,'written','DEMO-1')",(s,))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("UPDATE hqse_lab_relationship SET marketing_revision=2,marketing_at=unixepoch(),revision=2 WHERE session_id=?",(s,))
        self.db.execute("UPDATE hqse_lab_relationship SET verified_demo_at=unixepoch(),revision=2 WHERE session_id=?",(s,))
        self.db.execute("UPDATE hqse_lab_relationship SET marketing_revision=3,marketing_at=unixepoch(),revision=3 WHERE session_id=?",(s,))
        insert="INSERT OR IGNORE INTO hqse_lab_preview_outbox(session_id,event_key,kind,purpose,consent_revision,available_at) VALUES(?,'voluntary:3:welcome','welcome','voluntary',3,unixepoch())"
        self.db.execute(insert,(s,))
        self.db.execute(insert,(s,))
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM hqse_lab_preview_outbox").fetchone()[0],1)
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("UPDATE hqse_lab_preview_outbox SET status='sent' WHERE session_id=?",(s,))
        self.db.execute("UPDATE hqse_lab_relationship SET marketing_revision=0,marketing_at=NULL,revision=4 WHERE session_id=?",(s,))
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("INSERT INTO hqse_lab_preview_outbox(session_id,event_key,kind,purpose,consent_revision,available_at) VALUES(?,'voluntary:3:roles','roles','voluntary',3,unixepoch())",(s,))
        self.db.execute("UPDATE hqse_lab_relationship SET marketing_revision=5,marketing_at=unixepoch(),revision=5 WHERE session_id=?",(s,))
        self.db.execute("UPDATE hqse_lab_applications SET status='withdrawn_test',withdrawn=CURRENT_TIMESTAMP WHERE session_id=?",(s,))
        self.assertEqual(self.db.execute("SELECT marketing_revision,revision,cancelled_at IS NOT NULL FROM hqse_lab_relationship WHERE session_id=?",(s,)).fetchone(),(0,6,1))
        self.assertEqual([x[0] for x in self.db.execute("SELECT event FROM hqse_lab_relationship_events WHERE session_id=? ORDER BY revision",(s,))],['requested','demo_verified','marketing_opt_in','marketing_revoked','marketing_opt_in','withdrawn'])
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("UPDATE hqse_lab_relationship_events SET event='cancelled' WHERE session_id=?",(s,))
        self.assertEqual(self.db.execute("SELECT COUNT(*) FROM email_outbox").fetchone()[0],0)
        self.db.execute("DELETE FROM sessions WHERE id=?",(s,))
        for table in ('hqse_lab_relationship','hqse_lab_relationship_events','hqse_lab_preview_outbox'):
            self.assertEqual(self.db.execute("SELECT COUNT(*) FROM "+table).fetchone()[0],0)
    def test_relationship_real_session_and_stale_consent_denied(self):
        self.db.execute("INSERT INTO sessions(id,test) VALUES('not-a-test',0)")
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("INSERT INTO hqse_lab_relationship(session_id,channel,notice_version) VALUES('not-a-test','written','DEMO-1')")
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("INSERT INTO hqse_lab_preview_outbox(session_id,event_key,kind,purpose,available_at) VALUES('not-a-test','contact:verify','contact_verify','transactional',unixepoch())")
        s=self.lab_candidate(502)
        with self.assertRaises(sqlite3.IntegrityError):
            self.db.execute("INSERT INTO hqse_lab_preview_outbox(session_id,event_key,kind,purpose,consent_revision,available_at) VALUES(?,'voluntary:1:welcome','welcome','voluntary',1,unixepoch())",(s,))

    def test_archive_role_and_immutable_audit(self):
        db = self.db if hasattr(self, 'db') else self.conn
        db.execute("INSERT INTO hqse_lab_archive_grants(id,token_hash,expires_at) VALUES('qa-archive',?,unixepoch()+600)", ('a'*64,))
        db.execute("INSERT INTO hqse_lab_archive_audit(grant_id,kind,reference) VALUES('qa-archive','list',NULL)")
        ref = 'HQSE-TEST-' + 'A'*24
        db.execute("INSERT INTO hqse_lab_archive_audit(grant_id,kind,reference) VALUES('qa-archive','case',?)",(ref,))
        with self.assertRaises(sqlite3.IntegrityError):
            db.execute("UPDATE hqse_lab_archive_audit SET kind='receipt' WHERE grant_id='qa-archive'")
        with self.assertRaises(sqlite3.IntegrityError):
            db.execute("DELETE FROM hqse_lab_archive_audit WHERE grant_id='qa-archive'")
        with self.assertRaises(sqlite3.IntegrityError):
            db.execute("INSERT INTO hqse_lab_archive_grants(id,token_hash,role,expires_at) VALUES('qa-bad',?,'viewer',unixepoch()+600)",('b'*64,))
        with self.assertRaises(sqlite3.IntegrityError):
            db.execute("INSERT INTO hqse_lab_archive_audit(grant_id,kind,reference) VALUES('qa-archive','receipt','invalid')")

if __name__=='__main__': unittest.main(verbosity=2)
