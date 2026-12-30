const express=require('express');
const router=express.Router({});
const wrapaysnc=require("../utils/wrapaysnc");
const passport=require("passport");
const { SaveRedirectUrl } = require('../middleware.js');
const usercontroller=require('../controller/user.js');

//combining route

//signup
router.route("/signup")
.get(usercontroller.renderSignUp)
.post(wrapaysnc(usercontroller.SignUp));

//login
router.route("/login")
.get(usercontroller.renderlogin)
.post(SaveRedirectUrl,
    passport.authenticate('local', { failureRedirect: '/login' ,failureFlash:true}),
    usercontroller.login);

//logout
router.get("/logout",usercontroller.logout)
module.exports=router;