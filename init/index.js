// Program to initialize database with data.js data.
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose=require('mongoose');
const mbxGeocoding=require('@mapbox/mapbox-sdk/services/geocoding');
const initData=require('./data.js');
const Listing=require('../models/listing.js');

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("DB Connected");
  } catch (err) {
    console.log(err);
    throw err;
  }
}

const initDB=async ()=>{
  await connectDB();
  await Listing.deleteMany({});
  const geocodingClient=mbxGeocoding({accessToken:process.env.MAP_TOKEN});

  initData.data=await Promise.all(initData.data.map(async (obj)=>{
    const response=await geocodingClient.forwardGeocode({
      query:`${obj.location}, ${obj.country}`,
      limit:1
    }).send();

    if(!response.body.features.length){
      throw new Error(`No coordinates found for "${obj.location}, ${obj.country}"`);
    }

    return {
      ...obj,
      owner:'6ab2637f403d66ed5c412b83',
      geometry:response.body.features[0].geometry
    };
  }));

  await Listing.insertMany(initData.data);
  console.log('Data initialized successfully.');
  await mongoose.disconnect();
}

initDB().catch(async (err)=>{
  console.error(err);
  await mongoose.disconnect();
  process.exitCode=1;
});