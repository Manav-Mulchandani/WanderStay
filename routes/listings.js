const express=require('express');
const router=express.Router();
const {isLoggedIn,isOwner,validateListing}=require('../middleware');
const listingController=require('../controllers/listings');
const multer=require('multer');
const {storage}=require('../cloudConfig');
const upload=multer({storage});

//Index Route : To display all listing and to create listings.
router.route('/')
.get(listingController.index)
.post(isLoggedIn,upload.single('url'),validateListing,listingController.createListing)

//New Route : Form to add new listing.
router.get('/new',isLoggedIn,listingController.renderNewForm);

//Show/Update/Delete Route : To display/update/delete a particular listing by ID.
router.route('/:id')
.get(listingController.showListing)
.patch(isLoggedIn,upload.single('url'),validateListing,isOwner,listingController.updateListing)
.delete(isLoggedIn,isOwner,listingController.destroyListing)

//Edit Route : To edit a particular listing by ID.
router.get('/:id/edit',isLoggedIn,isOwner,listingController.editListing);

router.post('/search',listingController.searchListing)

module.exports=router;