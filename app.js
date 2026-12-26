// All needed packages are required.
if(process.env.NODE_ENV!='production'){
  require('dotenv').config();
}

const express=require('express');
const mongoose=require('mongoose');
const app=express();
const path=require('path');
const methodOverride=require('method-override');
const ejsMate=require('ejs-mate');
const ExpressError=require('./utils/ExpressError');
const session=require('express-session');
const {MongoStore} = require('connect-mongo');
const flash=require('connect-flash');
const passport = require('passport');
const LocalStrategy=require('passport-local');
const User=require('./models/user');
const dns = require('dns');

dns.setServers(['1.1.1.1', '1.0.0.1']);

const listingsRouter=require('./routes/listings');
const reviewsRouter=require('./routes/reviews');
const usersRouter=require('./routes/users');

const store=MongoStore.create({
  mongoUrl: process.env.MONGO_URI,
  crypto:{
    secret:process.env.SECRET
  },
  touchAfter:24*3600
});

store.on('error',(err)=>{
  console.log('ERROR IN MONGO SESSION STORE',err);
});

const sessionOptions={
  store,
  secret:process.env.SECRET,
  resave:false,
  saveUninitialized:true,
  cookie:{
    expires:Date.now()+7*24*60*60*1000,  // 7 days after current time.
    maxAge:7*24*60*60*1000,
    httpOnly:true
  }
};

// Middlewares
app.set('view engine','ejs');
app.set('views',path.join(__dirname,'views'));
app.use(express.urlencoded({extended:true}));
app.use(methodOverride('_method'));
app.engine('ejs',ejsMate);
app.use(express.static(path.join(__dirname,'public')));

// Session and flash usage
app.use(session(sessionOptions));
app.use(flash());

// passport-local implementation
app.use(passport.initialize());
app.use(passport.session());
passport.use(new LocalStrategy(User.authenticate()));

passport.serializeUser(User.serializeUser());
passport.deserializeUser(User.deserializeUser());

// Function to connect the server with MongoDB.
async function connectDB() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("DB Connected");
  } catch (err) {
    console.log(err);
  }
}

connectDB();

// Port created for server.
app.listen(8080,()=>{
    console.log('Server is running on port 8080');
});

// Root Route
// app.get('/',(req,res)=>{
//   res.send('Hi! I am root.');
// });

// Middleware to store flash messages in local variables
app.use((req,res,next)=>{
  res.locals.success=req.flash('success');
  res.locals.error=req.flash('error');
  res.locals.currUser=req.user;
  next();
})

// app.get('/demouser',async (req,res)=>{
//   let fakeUser=new User({
//     email:'student@gmail.com',
//     username:'sigma-student'
//   });

//   let registeredUser=await User.register(fakeUser,'helloworld');
//   res.send(registeredUser);
// })

// All listing, review and user routes.
app.use('/listings',listingsRouter);
app.use('/listings/:id/reviews',reviewsRouter);
app.use('/',usersRouter);


//Page not found error handling middleware
app.use((req,res,next)=>{
  next(new ExpressError(404,'Error 404, Page not found !!'));
})

// Middleware to send custom error messages
app.use((err,req,res,next)=>{
  let{statusCode=500,message="Something went wrong!"}=err;
  res.status(statusCode).render('error.ejs',{message});
  console.log(statusCode);
  console.log(message);
});