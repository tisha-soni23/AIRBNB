const listing=require('../models/listing.js');
const mbxgeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const maptoken=process.env.MAP_API
const geocodingClient = mbxgeocoding({ accessToken: maptoken });
//index route
module.exports.index=async (req, res) => {
    let lists = await listing.find({});
    res.render("index.ejs", { lists });
}
//newform
module.exports.rendernewform=async(req,res)=>{
    res.render("new.ejs");
}
///newlistingadd
module.exports.newlisting=async(req,res)=>{ 
    let response=await geocodingClient.forwardGeocode({
    query: req.body.listings.location,
    limit: 1,
    })
  .send();
  console.log(response.body.features[0].geometry);
    let url=req.file.path;
    let filename=req.file.filename;
    if(!req.body.listings){
        throw new ExpressError(400,"send valid data for listing")
    }
    let newlisting=new listing(req.body.listings);
    newlisting.owner=req.user._id;
    newlisting.image={url,filename};
    newlisting.geometry=response.body.features[0].geometry;
    console.log(newlisting);
    await newlisting.save();
    //add flash
    req.flash("success","new listing created");
    res.redirect("/listing");
}
//showlisting
module.exports.showlisting=async (req,res)=>{
    let {id}=req.params;
    let data=await listing.findById(id).populate({path:"reviews",populate:{
        path:"author"}}).populate("owner");
    if(!data){
         req.flash("error","listing does not exist "); 
         return res.redirect("/listing")
    }
   
    res.render("show.ejs",{data});
}
//edit route
module.exports.editlisting=async(req,res)=>{
     let {id}=req.params;
    let data=await listing.findById(id);
    req.flash("success","listing edited");
     if(!data){
         req.flash("error","listing does not exist "); 
         return res.redirect("/listing")
    }
    let currentimg=data.image.url;
    currentimg=currentimg.replace("/upload","/upload/w_250")
    res.render("edit.ejs",{data,currentimg})
}
//updateroute
module.exports.updatelisting=async(req,res)=>{
     if(!req.body.listings){
        throw new ExpressError(400,"send valid data for listing")
    }
    let {id}=req.params;
    let list=req.body.listings;
    let newdata=await listing.findByIdAndUpdate(id,{...list});
    if(typeof req.file!=="undefined"){
        let url=req.file.path;
        let filename=req.file.filename;
        newdata.image={url,filename}
        await newdata.save();
    }
    
    req.flash("success","listing updated");
    res.redirect(`/listing/${id}`)  
}
//deletelisting
module.exports.deletelisting=async(req,res)=>{
     let {id}=req.params;
     await listing.findByIdAndDelete(id);
      req.flash("success","listing deleted");
     res.redirect("/listing")
}