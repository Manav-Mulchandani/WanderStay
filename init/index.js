// Program to initialize database with data.js data.
require('dotenv').config({ path: require('path').join(__dirname, '..', '.env') });
const mongoose=require('mongoose');
const mbxGeocoding=require('@mapbox/mapbox-sdk/services/geocoding');
const initData=require('./data.js');
const Listing=require('../models/listing.js');
const User=require('../models/user');

if(process.env.NODE_ENV==='production'){
  throw new Error('Database seeding is disabled in production.');
}

if(process.env.ALLOW_DATABASE_RESET!=='true'){
  throw new Error('Database seeding is disabled. Set ALLOW_DATABASE_RESET=true only for a local development database.');
}

if(!process.env.MONGO_URI){
  throw new Error('MONGO_URI is required for database seeding.');
}

if(!process.env.MAP_TOKEN){
  throw new Error('MAP_TOKEN is required for database seeding.');
}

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

  let demoOwner=await User.findOne({username:'wanderstay-demo'});
  if(!demoOwner){
    demoOwner=await User.register(
      new User({
        username:'wanderstay-demo',
        email:'wanderstay-demo@example.com'
      }),
      process.env.DEMO_OWNER_PASSWORD || 'WanderStayDemo123!'
    );
  }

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
      owner:demoOwner._id,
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