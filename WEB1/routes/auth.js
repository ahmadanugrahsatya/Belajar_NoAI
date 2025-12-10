        var express = require('express');
        var bcrypt = require('bcrypt');
        var router = express.Router();
        const { isLoggedIn, isAdmin, isUser } = require('../middleware/users');
        const sanitizeHtml = require('sanitize-html');




        /* GET users listing (login page) */
        router.get('/', function(req, res, next) {
          
          const page = req.query.page === 'login' ? 'login' : 'register';
          const title = page === 'login' ? 'Login' : 'Register';
          
          res.render(page, { title });
        });

        /* POST proses login */
       router.post('/login', async function(req, res, next) {

  const db = req.app.locals.db;
  
  const username = sanitizeHtml(req.body.username);
  const password = req.body.password; // password TIDAK perlu sanitize
  
  const sql = "SELECT * FROM user WHERE username = ?";
  
  db.query(sql, [username], async (err, results) => {
    if (err) return next(err);
    
    // cek user ada atau tidak
    if (results.length === 0) {
      return res.send("username atau password salah");
    }

    const user = results[0];

    // cocokkan password (plaintext vs hash)
    const match = await bcrypt.compare(password, user.password_hash);

    if (!match) {
      return res.send("username atau password salah");
    }

    // jika password benar → buat session
    req.session.user = {
      id: user.id,
      username: user.username,
      role: user.role
    };

    // redirect sesuai role
    if (user.role === 'admin') {
      return res.redirect('/admin');
    } else {
      return res.redirect('/users');
    }
  });
});

        router.post('/register', async function(req, res, next){
            const db = req.app.locals.db;

            try {
                const username = req.body.username;
                const password = req.body.password;
                const email = req.body.email;
                const role = 'user';

                const saltRounds = 10;

                const password_hash = await bcrypt.hash(password, saltRounds);

                const query = "INSERT INTO user (username, password_hash, email, role) VALUES (?, ?, ?, ?)";
                const params = [username, password_hash, email, role];

                db.query(query, params, (err, result) => {
                    if (err) {
                        console.error(err);
                        return res.status(500).json({ message: "Gagal menyimpan" });
                    }

                    res.redirect('/auth?page=login');
                });

            } catch (error) {
                console.error(error);
                res.status(500).json({ message: "Error server" });
            }
        });


        module.exports = router;