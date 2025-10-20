const Listing = require("./models/listing");
const Review = require("./models/review");
const ExpressError = require("./utils/ExpressError");
const {listingSchema, reviewSchema} = require("./schemaValidation")

module.exports.isLoggedIn = (req, res, next)=>{
    console.log(req.user);
    if(!req.isAuthenticated()){
        req.session.redirectUrl = req.originalUrl;
        req.flash("error", "To do any changes, you must be logged in");
        return res.redirect("/login");
    }
    next();
}

module.exports.redirectUrl = (req, res, next) => {
    if (req.session.redirectUrl) {
        // If redirectUrl contains a DELETE/PUT route, fallback to listing show page
        if (req.session.redirectUrl.includes("_method=DELETE") || req.session.redirectUrl.includes("_method=PUT")) {
            let listingId = req.session.redirectUrl.split("/")[2]; // extracts /listings/:id/...
            res.locals.redirectUrl = `/listings/${listingId}`;
        } else {
            res.locals.redirectUrl = req.session.redirectUrl;
        }
    }
    next();
};


module.exports.isOwner = async(req, res, next)=>{
    let {id} = req.params;
    let listing= await Listing.findById(id);
    if(!listing.owner._id.equals(res.locals.currUser._id)){
        req.flash("error", "You are not allowed to modify");
        return res.redirect(`/listings/${id}`);
    }
    next();
}

module.exports.validateListing = (req, res, next)=>{
    let {error} = listingSchema.validate(req.body);
    if(error){
        console.log(error);
        let errMsg = error.details.map((el)=> el.message).join(",");
        throw new ExpressError(400, errMsg);
    }
    else{
        return next();
    }
}

module.exports.validateReview = (req, res, next)=>{
    let {error} = reviewSchema.validate(req.body);
    if(error){
        console.log(error);
        let errMsg = error.details.map((el)=> el.message).join(",");
        throw new ExpressError(400, errMsg);
    }
    else{
        return next();
    }
}

module.exports.isReviewAuthor = async(req, res, next)=>{
    let {id, reviewId} = req.params;
    let review= await Review.findById(reviewId);
    if(!review.author.equals(res.locals.currUser._id)){
        req.flash("error", "You are not the author of this review");
        return res.redirect(`/listings/${id}`);
    }
    next();
}