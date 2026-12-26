const Listing=require('../models/listing');
const mbxGeocoding=require('@mapbox/mapbox-sdk/services/geocoding');
const ExpressError=require('../utils/ExpressError');
const mapToken=process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({ accessToken: mapToken });

module.exports.index=async (req,res)=>{
  const {category}=req.query;
  const filter = category ? {category} : {};
  const allListings=await Listing.find(filter);
  res.render('listings/index.ejs',{allListings,category});
}

module.exports.renderNewForm=(req,res)=>{
  res.render('listings/new.ejs');
}

module.exports.showListing=async (req,res)=>{
  let {id}=req.params;
  const listing=await Listing.findById(id).populate({path:'reviews',populate:{path:'author'}}).populate('owner');
  if(!listing){
    req.flash('error','Listing not found');
    res.redirect('/listings');
  }else{
    res.render('listings/show.ejs',{listing});
  }
  
}

module.exports.createListing = async (req, res) => {
  let { title, description, price, location, country, category } = req.body;
  category = category || undefined;
  let response=await geocodingClient.forwardGeocode({
    query: `${location}, ${country}`,
    limit: 1
  })
    .send()

  const feature=response.body.features[0];
  if (!feature) {
    throw new ExpressError(400,`No coordinates found for "${location}, ${country}". Please enter a valid location.`);
  }

  const newListing = new Listing({
    title,
    description,
    price,
    location,
    country,
    category
  });

  if (req.file) {
    newListing.image = {
      url: req.file.path,
      filename: req.file.filename
    };
  }

  newListing.owner = req.user._id;
  newListing.geometry=feature.geometry;
  await newListing.save();

  req.flash('success', 'New listing added!');
  res.redirect('/listings');
};

module.exports.editListing=async (req,res)=>{
  let {id}=req.params;
  const listing=await Listing.findById(id);
  if(!listing){
    req.flash('error','Listing not found');
    res.redirect('/listings');
  }else{
    let originalImageUrl=listing.image.url;
    originalImageUrl=originalImageUrl.replace('/upload','/upload/w_250');
    res.render('listings/edit.ejs',{listing,originalImageUrl});
  }
  
}

module.exports.updateListing=async (req,res)=>{
  let {id}=req.params;
  const {title,description,price,location,country,category}=req.body;
  const updates={title,description,price,location,country};
  if(category){
    updates.category=category;
  }else{
    updates.$unset={category:1};
  }
  const currentListing=await Listing.findById(id);
  if (currentListing && (location !== currentListing.location || country !== currentListing.country)) {
    const response=await geocodingClient.forwardGeocode({
      query: `${location}, ${country}`,
      limit: 1
    }).send();
    const feature=response.body.features[0];
    if (!feature) {
      throw new ExpressError(400,`No coordinates found for "${location}, ${country}". Please enter a valid location.`);
    }
    updates.geometry=feature.geometry;
  }
  if (req.file) {
    updates.image = {
      url: req.file.path,
      filename: req.file.filename
    };
  }
  const listing=await Listing.findByIdAndUpdate(id,updates,{new:true,runValidators:true});
  if (!listing) {
    req.flash('error','Listing not found');
    return res.redirect('/listings');
  }
  req.flash('success',`'${title}' listing updated`);
  res.redirect(`/listings/${id}`);
}

module.exports.destroyListing=async (req,res)=>{
  let {id}=req.params;
  let listingName=await Listing.findById(id);
  req.flash('success',`'${listingName.title}' listing deleted`);
  await Listing.findByIdAndDelete(id);
  res.redirect('/listings');
}

module.exports.searchListing=async (req,res)=>{
  const search=(req.body.search || '').trim();

  if(!search){
    return res.redirect('/listings');
  }

  const escapedSearch=search.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
  const listing=await Listing.find({
    title:{$regex:escapedSearch,$options:'i'}
  });
  if(listing.length===0){
    req.flash('error','Results not found!');
    res.redirect('/listings');
  }else{
    res.render('listings/index.ejs',{allListings:listing,category:'Results'});
  }
  
}