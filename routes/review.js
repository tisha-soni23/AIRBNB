const express=require('express');
const router=express.Router({mergeParams:true});
const wrapaysnc=require("../utils/wrapaysnc");

const {validateReview,isLoggedin,isReviewAuthor}=require("../middleware.js");
const reviewcontroller=require("../controller/review.js")
//reviews route
//post route
router.post("/",isLoggedin,validateReview,wrapaysnc(reviewcontroller.showreviews));

//delete route
router.delete("/:reviewid",isLoggedin,isReviewAuthor,wrapaysnc(reviewcontroller.deletereview));
module.exports=router;