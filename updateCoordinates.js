
require("dotenv").config();

const mongoose = require("mongoose");
const Listing = require("./models/listing");
const mbxGeocoding = require("@mapbox/mapbox-sdk/services/geocoding");

const geocodingClient = mbxGeocoding({
    accessToken: process.env.MAP_TOKEN,
});

const updateCoordinates = async () => {
    await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");

    const allListings = await Listing.find({});

    for (let listing of allListings) {
        if (listing.geometry?.coordinates?.length === 2) {
            continue;
        }

        const response = await geocodingClient
            .forwardGeocode({
                query: `${listing.location}, ${listing.country}`,
                limit: 1,
            })
            .send();

        const feature = response.body.features[0];

        if (feature) {
            listing.geometry = feature.geometry;
            await listing.save();

            console.log("Updated:", listing.title, listing.geometry.coordinates);
        } else {
            console.log("Location not found:", listing.location);
        }
    }

    await mongoose.disconnect();
};

updateCoordinates().catch(async (err) => {
    console.log(err);
    await mongoose.disconnect();
});
