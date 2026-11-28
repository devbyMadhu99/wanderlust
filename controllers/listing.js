const Listing = require("../models/listing");
console.log("LISTING MODEL PATHS:", Object.keys(Listing.schema.paths));
console.log("GEOMETRY TYPE:", Listing.schema.path("geometry.type"));
console.log("GEOMETRY COORDINATES:", Listing.schema.path("geometry.coordinates"));
const mbxGeocoding = require('@mapbox/mapbox-sdk/services/geocoding');
const mbxToken = process.env.MAP_TOKEN;
const geocodingClient = mbxGeocoding({
    accessToken: mbxToken
});
// // INDEX
// module.exports.index = async(req, res) => {
//     const allListings = await Listing.find({});
//     res.render("listings/index.ejs", { allListings });
// };

// INDEX
module.exports.index = async(req, res) => {
    const { category, country } = req.query;

    let filter = {};

    if (category) {
        filter.category = category;
    }

    if (country && country.trim() !== "") {
        filter.country = {
            $regex: country.trim(),
            $options: "i"
        };
    }

    const allListings = await Listing.find(filter);

    res.render("listings/index.ejs", {
        allListings,
        category,
        searchCountry: country || ""
    });
};
// NEW
module.exports.renderNewForm = (req, res) => {
    res.render("listings/new.ejs");
};

// SHOW
module.exports.showListing = async(req, res) => {
    let { id } = req.params;

    const listing = await Listing.findById(id)
        .populate({
            path: "reviews",
            populate: {
                path: "author"
            }
        })
        .populate("owner");

    if (!listing) {
        req.flash("error", "Listing you requested for does not exist!");
        return res.redirect("/listings");
    }

    console.log("Listing ID:", listing._id);
    console.log("Listing Geometry:", listing.geometry);
    res.render("listings/show.ejs", { listing });
};
// CREATE
// CREATE
module.exports.createListing = async(req, res, next) => {
    let response = await geocodingClient
        .forwardGeocode({
            query: req.body.listing.location,
            limit: 1,
        })
        .send();

    let url = req.file.path;
    let filename = req.file.filename;

    const newListing = new Listing(req.body.listing);
    newListing.owner = req.user._id;
    newListing.image = { url, filename };

    newListing.geometry = response.body.features[0].geometry;

    let savedListing = await newListing.save();

    console.log("SAVED GEOMETRY:", savedListing.geometry);

    req.flash("success", "New Listing Created!");
    res.redirect("/listings");
};
// EDIT
// module.exports.renderEditForm = async(req, res) => {
//     let { id } = req.params;
//     const listing = await Listing.findById(id);
//     if (!listing) {
//         req.flash("error", "Listing you requested for does not exist!");
//         return res.redirect("/listings");
//     }
//     let originalImageUrl = listing.image.url;
//     originalImageUrl = originalImageUrl.replace("/upload", "/upload/h_300,w_250");
//     res.render("listings/edit.ejs", { listing, originalImageUrl });
// };
module.exports.renderEditForm = async(req, res) => {
    let { id } = req.params;
    const listing = await Listing.findById(id);

    if (!listing) {
        req.flash("error", "Listing you requested does not exist!");
        return res.redirect("/listings");
    }

    let originalImageurl = listing.image.url;

    originalImageurl = originalImageurl.replace(
        "/upload",
        "/upload/w_250"
    );

    res.render("listings/edit.ejs", {
        listing,
        originalImageurl
    });
};

// UPDATE
module.exports.updateListing = async(req, res) => {
    let { id } = req.params;
    let listing = await Listing.findByIdAndUpdate(id, {...req.body.listing });
    if (typeof req.file !== "undefined") {
        let url = req.file.path;
        let filename = req.file.filename;
        listing.image = { url, filename };
        await listing.save();

    }
    req.flash("success", "Listing Updated!");
    res.redirect(`/listings/${id}`);
};

// DELETE
module.exports.deleteListing = async(req, res) => {
    let { id } = req.params;

    let deletedListing = await Listing.findByIdAndDelete(id);
    console.log("deleted listing is", deletedListing);

    req.flash("success", "New Listing Deleted!");
    res.redirect("/listings");
};