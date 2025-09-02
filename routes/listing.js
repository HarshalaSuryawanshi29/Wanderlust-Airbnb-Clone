const express = require('express');
const router = express.Router();
const wrapAsync = require("../utils/wrapAsync.js");
const Listing = require("../models/listing.js");
const {isLoggedIn , isOwner , validateListing} = require("../middleware.js")
const listingController = require("../controllers/listings.js");
const { renderNewForm } = require('../controllers/listings.js');
const { showListing } = require('../controllers/listings.js');

const multer = require("multer");
const { storage } = require("../cloudConfig.js");
//here multer saves all files(images) in cloudinary storage
const upload = multer({ storage });

//we use this whose routes are same and write them in an compact format like this router.route
//INDEX ROUTE and Create Route(accepting post request)

router
  .route("/")
  .get(wrapAsync(listingController.index))
  .post(
    isLoggedIn ,
    upload.single("listing[image]"),
    validateListing,
    wrapAsync(listingController.createListing)
  );

   


//NEW ROUTE
//passing isloggedIn middleware here
router.get("/new", isLoggedIn , listingController.renderNewForm);   
   
//SHOW ROUTE and UPDATE ROUTE and DELETE ROUTE
router
  .route("/:id")
  .get(wrapAsync(listingController.showListing))
  .put(
    isLoggedIn ,
    isOwner ,
    upload.single("listing[image]"),
    validateListing, 
    wrapAsync(listingController.updateListing)
   )
   .delete(
    isLoggedIn ,
    isOwner ,
    wrapAsync(listingController.destroyListing)
   );

//EDIT ROUTE
router.get(
    "/:id/edit" , 
    isLoggedIn ,
    isOwner ,
    wrapAsync(listingController.renderEditForm));




module.exports = router;
