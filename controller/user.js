const User=require("../models/user.js");

module.exports.renderSignUp=(req,res)=>{
    res.render("users/signup");
}
//signup
module.exports.SignUp=async(req,res)=>{
    try{
        let {username,email,password}=req.body;
        const newUser=new User({email,username});
        const registeredUser=await User.register(newUser,password);
        console.log(registeredUser);
        req.login(registeredUser,(err)=>{
            if(err){
                return next(err)
            }
            req.flash("success","welcome to wanderlust!");
            res.redirect("/listing");
        })
       
    }catch(e){
        req.flash("error",e.message);
        res.redirect("/signup");
    }
}
//login
module.exports.renderlogin=(req,res)=>{
    res.render("users/login")
}
module.exports.login=async(req, res)=>{
        req.flash("success","welcome back to wanderlust");
        let redirectUrl=res.locals.redirectUrl ||"/listing"
        res.redirect(redirectUrl);
    }
//logout
module.exports.logout=(req,res,next)=>{
    req.logout((err)=>{
        if(err){
            return next(err);
        }
        req.flash("success","you are logged out");
        res.redirect("/listing");
    })

}