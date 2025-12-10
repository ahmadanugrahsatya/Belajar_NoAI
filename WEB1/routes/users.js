var express = require("express");
var router = express.Router();


router.get('/', function(req, res, next){
    res.render('user/dashboard', {title: "MyWeb | Dashboard", selamat: req.session.user.username});
});
    
router.get('')

module.exports = router;