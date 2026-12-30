if(process.env.NODE_ENV!="production"){
    require('dotenv').config()
}
const express=require('express');
const app=express();
const mongoose=require("mongoose");
const path=require('path');
const mehtodOverride=require("method-override");
const ejsMate=require("ejs-mate");
const ExpressError=require("./utils/expresserr");//custom error with status and message
const listingsROUTER=require("./routes/listing.js");
const reviewsROUTER=require("./routes/review.js");
const userROUTER=require("./routes/user.js");
const session=require("express-session");
const flash=require("connect-flash");
const passport=require("passport");
const LocalStrategy=require("passport-local");
const User=require("./models/user.js");
const { MongoStore } = require("connect-mongo");

app.set("views",path.join(__dirname,"views"));
app.set("view engine","ejs");
app.use(express.static(path.join(__dirname,"public")));
app.use(express.urlencoded({extended:true}));
app.use(mehtodOverride("_method"));
app.engine("ejs",ejsMate);
let db_URL=process.env.ATLAS_URL;

const store = MongoStore.create({
  mongoUrl: db_URL,
 crypto:{
    secret:process.env.SECRET
 },
  touchAfter: 24 * 3600
})
store.on("error",()=>{
    console.log("ERROR IN MONGO SESSION STORE",err);
})
const sessionOptions={
    store,
    secret:process.env.SECRET,
    resave:false,
    saveUninitialized:true,
    cookie:{
        expires:Date.now()+7*24*60*60*60*1000,
        maxAge:7*24*60*60*60*1000,
        httpOnly:true,
    }
}

main().then(()=>{
    console.log("connection sucessfull");
})
.catch((err)=>{
    console.log(err);
})
async function main(){
    await mongoose.connect(db_URL);
     console.log("DB name:", mongoose.connection.name);

}
//"mongodb://127.0.0.1:27017/wonderlust"
app.use(session(sessionOptions));
app.use(flash());
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));
passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());
//middleware
app.use((req,res,next)=>{
    res.locals.success=req.flash("success");
    res.locals.error=req.flash("error");
    res.locals.curruser=req.user;
    next();
});

// app.get("/demouser",async(req,res)=>{
//     let fakeuser=new User({
//         email:"stufdent@gmail.com",
//         username:"delta_student"
//     })
//     let registereduser=await User.register(fakeuser,"helloworld");
//     res.send(registereduser);
// })


app.use("/listing",listingsROUTER);
app.use("/listing/:id/reviews",reviewsROUTER)
app.use("/",userROUTER)

app.all("/{*splat}",(req,res,next)=>{
    next (new ExpressError(404,"page not found!"))
})
//custom error handling
app.use((err,req,res,next)=>{
    let {statusCode=500,message="something went wrong"}=err;
    res.status(statusCode).render("error.ejs",{message});   
})
app.listen(8080,()=>{
    console.log("sever is working")
})

