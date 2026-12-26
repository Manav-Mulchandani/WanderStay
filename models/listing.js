const mongoose=require('mongoose');
const Schema=mongoose.Schema;
const Review=require('./review');

async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("DB Connected");
  } catch (err) {
    console.log(err);
  }
}

// Database Schema is defined.
const listingSchema = new mongoose.Schema({
    title:{
        type:String,
        required:true
    },
    description:{
        type:String,
        required:true
    },
    image:{
        filename:{
            type:String,
            default:"listingimage"
        },
        url:{
            type:String,
            set:(v)=>v===""?"https://uc.orez.io/w/files/e228aa2d3a424b00a059a4840de6df34":v,
            default:"https://uc.orez.io/w/files/e228aa2d3a424b00a059a4840de6df34"
        }
    },
    price:{
        type:Number,
        required:true
    },
    location:{
        type:String,
        required:true
    },
    country:{
        type:String,
        required:true
    },
    reviews:[
        {
            type:Schema.Types.ObjectId,
            ref:'Review'
        }
    ],
    owner:{
        type:Schema.Types.ObjectId,
        ref:'User'
    },
    geometry:{
        type: {
            type: String, // Don't do `{ location: { type: String } }`
            enum: ['Point'], // 'location.type' must be 'Point'
            required: true
        },
        coordinates: {
            type: [Number],
            required: true
        }
    },
    category:{
        type:String,
        enum:['Trending','Rooms','Iconic Cities','Mountains','Castles','Amazing Pools','Camping','Farms','Arctic']
    }
});

// Middleware to delete reviews of listing when that listing is being deleted.
listingSchema.post('findOneAndDelete',async(listing)=>{
    if(listing){
        await Review.deleteMany({_id:{$in:listing.reviews}})
    }
})

// Model exported to be used by different files.
const Listing = mongoose.model('Listing',listingSchema);
module.exports=Listing;