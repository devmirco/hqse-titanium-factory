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
if __name__=='__main__': unittest.main(verbosity=2)
