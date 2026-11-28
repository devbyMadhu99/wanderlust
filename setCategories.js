const mongoose = require("mongoose");
require("dotenv").config();
const Listing = require("./models/listing");

const categories = [
    ["Cozy Beachfront Cottage", "Malibu", "Trending"],
    ["Modern Loft in Downtown", "New York City", "Rooms"],
    ["Mountain Retreat", "Aspen", "Mountains"],
    ["Historic Villa in Tuscany", "Florence", "Farms"],
    ["Secluded Treehouse Getaway", "Portland", "Camping"],
    ["Beachfront Paradise", "Cancun", "Trending"],
    ["Rustic Cabin by the Lake", "Lake Tahoe", "Camping"],
    ["Luxury Penthouse with City Views", "Los Angeles", "Iconic Cities"],
    ["Ski-In/Ski-Out Chalet", "Verbier", "Mountains"],
    ["Safari Lodge in the Serengeti", "Serengeti National Park", "Camping"],
    ["Historic Canal House", "Amsterdam", "Iconic Cities"],
    ["Private Island Retreat", "Fiji", "Trending"],
    ["Charming Cottage in the Cotswolds", "Cotswolds", "Farms"],
    ["Historic Brownstone in Boston", "Boston", "Iconic Cities"],
    ["Beachfront Bungalow in Bali", "Bali", "Trending"],
    ["Mountain View Cabin in Banff", "Banff", "Mountains"],
    ["Art Deco Apartment in Miami", "Miami", "Rooms"],
    ["Tropical Villa in Phuket", "Phuket", "Trending"],
    ["Historic Castle in Scotland", "Scottish Highlands", "Castles"],
    ["Desert Oasis in Dubai", "Dubai", "Trending"],
    ["Rustic Log Cabin in Montana", "Montana", "Camping"],
    ["Beachfront Villa in Greece", "Mykonos", "Trending"],
    ["Eco-Friendly Treehouse Retreat", "Costa Rica", "Camping"],
    ["Historic Cottage in Charleston", "Charleston", "Iconic Cities"],
    ["Modern Apartment in Tokyo", "Tokyo", "Iconic Cities"],
    ["Lakefront Cabin in New Hampshire", "New Hampshire", "Camping"],
    ["Luxury Villa in the Maldives", "Maldives", "Trending"],
    ["Ski Chalet in Aspen", "Aspen", "Mountains"],
    ["Secluded Beach House in Costa Rica", "Costa Rica", "Trending"],
];

async function updateCategories() {
    try {
        await mongoose.connect("mongodb://127.0.0.1:27017/wanderlust");

        for (let [title, location, category] of categories) {
            await Listing.updateMany(
                { title, location },
                { $set: { category } }
            );
        }

        console.log("All demo listing categories updated successfully!");

        const count = await Listing.countDocuments({
            category: { $exists: true },
        });

        console.log("Listings with categories:", count);

        await mongoose.connection.close();
    } catch (err) {
        console.log(err);
        await mongoose.connection.close();
    }
}

updateCategories();