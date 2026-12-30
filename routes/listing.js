const express=require('express');
const router=express.Router();
const wrapaysnc=require("../utils/wrapaysnc.js");
const {isLoggedin,isOwner,validatelisting}=require("../middleware.js");
const listingcontroller=require("../controller/listings.js");
const multer  = require('multer');
const { storage } = require("../cloudconfig.js");
const upload = multer({ storage })

//combining routes
router.route("/")
.get(wrapaysnc(listingcontroller.index))//index route
//.post(isLoggedin,validatelisting,wrapaysnc(listingcontroller.newlisting))//add listing
router.route("/")
  .get(wrapaysnc(listingcontroller.index))
  .post(isLoggedin,validatelisting,upload.single("listings[image]"),wrapaysnc(listingcontroller.newlisting));
//new listing
router.get("/new",isLoggedin,wrapaysnc(listingcontroller.rendernewform));

router.route("/:id")
.get(wrapaysnc(listingcontroller.showlisting))//showroute
.put(isLoggedin,isOwner,validatelisting,upload.single("listings[image]"),wrapaysnc(listingcontroller.updatelisting))//update route
.delete(isLoggedin,isOwner,wrapaysnc(listingcontroller.deletelisting));//delete route of listings
// edit route
router.get("/:id/edit",isLoggedin,isOwner,wrapaysnc(listingcontroller.editlisting));
module.exports=router;