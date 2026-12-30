const listing=require('../models/listing.js');
const Review=require("../models/reviews.js");
//show listing
module.exports.showreviews=async(req,res)=>{
    let listing1=await listing.findById(req.params.id);
    let newReview=new Review(req.body.review);
    newReview.author=req.user._id
    listing1.reviews.push(newReview);
    await newReview.save();
    await listing1.save();
    console.log("new review saved");
     req.flash("success","review created");
    res.redirect(`/listing/${listing1._id}`)
}
//deleteroute
module.exports.deletereview=async(req,res)=>{
    let {id,reviewid}=req.params;
    await listing.findByIdAndUpdate(id,{$pull: {reviews:reviewid}});
    await Review.findByIdAndDelete(reviewid); 
     req.flash("success","review deleted "); 
    res.redirect(`/listing/${id}`)
}