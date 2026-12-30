const listing = require("./models/listing");
const Review=require("./models/reviews.js");
const ExpressError=require("./utils/expresserr");//custom error with status and message
const {listingschema}=require("./schema.js");
const {reviewschema}=require("./schema.js");

module.exports.isLoggedin=(req,res,next)=>{
    console.log(req.user);
    if(!req.isAuthenticated()){
        req.session.redirectUrl=req.originalUrl;
        req.flash("error","you must be logged in first!");
        return res.redirect("/login")
    }
    next();
}
module.exports.SaveRedirectUrl=(req,res,next)=>{
    if(req.session.redirectUrl){
        res.locals.redirectUrl=req.session.redirectUrl
    }
    next();
}
module.exports.isOwner=async(req,res,next)=>{
    let {id}=req.params;
    let Listing=await listing.findById(id);
    if(!Listing.owner.equals(res.locals.curruser._id)){
        req.flash("error","you are not permitted");
        return res.redirect(`/listing/${id}`)
    }
    next();
}
//validate listing
module.exports.validatelisting=(req,res,next)=>{
    let {error}=listingschema.validate(req.body);
    console.log(req.body);
    console.log({error});
    if(error){
        let errmsg=error.details.map((el)=>el.message).join(",")
        console.log(error.details); 
        throw new ExpressError(400,errmsg);       
    }
    else{
        next();
    }
}

module.exports.validateReview=(req,res,next)=>{
    let {error}=reviewschema.validate(req.body);
    console.log(req.body);
    console.log({error});
    if(error){
        let errmsg=error.details.map((el)=>el.message).join(",")
        console.log(error.details); 
        throw new ExpressError(400,errmsg);       
    }
    else{
        next();
    }
}
module.exports.isReviewAuthor=async(req,res,next)=>{
    let {id,reviewid}=req.params;
    let review=await Review.findById(reviewid);
    if(!review.author.equals(res.locals.curruser._id)){
        req.flash("error","you are not permitted");
        return res.redirect(`/listing/${id}`)
    }
    next();
}