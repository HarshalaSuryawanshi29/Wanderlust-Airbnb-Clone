const mongoose = require("mongoose");
const Schema = mongoose.Schema;

const reviewSchema = new Schema({
    comment: {
        type: String, 
        required: true
    },
    rating: {
        type: Number,
        min: 1,
        max: 5,
       
    },
    createdAt: {
        type: Date,
        default: Date.now
    },
    author: {
        //any user which is logged in become author thats why we pass refernce of the User Schema
        type: Schema.Types.ObjectId,
        ref: "User",
    }
});

module.exports = mongoose.model("Review", reviewSchema);
