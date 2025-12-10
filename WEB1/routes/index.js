var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Homepage', link1: 'login', link2: 'register'});
});

module.exports = router;
