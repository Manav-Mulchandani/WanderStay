const express=require('express');
const router=express.Router({mergeParams:true});
const {isReview,isLoggedIn,validateReview}=require('../middleware');
const reviewController=require('../controllers/reviews');

// Reviews : Post Route
router.post('/',isLoggedIn,validateReview,reviewController.createReview);

// Reviews : Delete Route
router.delete('/:reviewId',isLoggedIn,isReview,reviewController.destroyReview);

module.exports=router;