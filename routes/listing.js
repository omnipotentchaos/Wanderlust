const express = require("express");
const router = express.Router();
const {listingSchema, reviewSchema} = require("../schemaValidation");
const Listing = require("../models/listing");
const wrapAsync = require("../utils/wrapAsync");
const Review = require("../models/review");
const {isLoggedIn, isOwner, validateListing} = require("../middleware");
const listingController = require("../controllers/listings");
const {storage} = require("../cloudConfig");

const multer = require("multer");
const upload = multer({storage});


router.route("/")
.get(listingController.index)
.post(isLoggedIn,  validateListing, upload.single("listing[image]") ,  listingController.createListing );

//* new route
router.get("/new", isLoggedIn, listingController.renderNewForm);

router.route("/:id")
.get(listingController.showListing)
.put( isLoggedIn, isOwner, upload.single("listing[image]"), validateListing ,listingController.updateListing)
.delete(isLoggedIn, isOwner, listingController.destroyListing);






//* edit route
router.get("/:id/edit", isLoggedIn, isOwner, listingController.renderEditForm);



module.exports = router;