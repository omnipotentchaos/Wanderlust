const express = require("express");
const router = express.Router({ mergeParams: true });
const {listingSchema, reviewSchema} = require("../schemaValidation");
const ExpressError = require("../utils/ExpressError");
const Listing = require("../models/listing");
const wrapAsync = require("../utils/wrapAsync");
const Review = require("../models/review");
const {validateReview, isLoggedIn, isReviewAuthor} = require("../middleware");
const reviewController = require("../controllers/reviews");

//* Review Route
router.post("/", isLoggedIn, validateReview, reviewController.createReview );

//* delete review route 
router.delete("/:reviewId", isLoggedIn, isReviewAuthor, reviewController.destroyReview);

module.exports = router;