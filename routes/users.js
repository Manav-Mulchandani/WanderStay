const express=require('express');
const router=express.Router();
const passport=require('passport');
const {saveRedirectUrl}=require('../middleware');
const userController=require('../controllers/users');

//Signup Route: To render signup form and signing up user.
router.route('/signup')
.get(userController.renderSignupForm)
.post(userController.signup)

//Login Route: To render login form and loging in user.
router.route('/login')
.get(userController.renderLoginForm)
.post(saveRedirectUrl,passport.authenticate('local',{failureRedirect:'/login',failureFlash:true}),userController.login)

//Logout Route: To logout user
router.get('/logout',userController.logout);

module.exports = router;