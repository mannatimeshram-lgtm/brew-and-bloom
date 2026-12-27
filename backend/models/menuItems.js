const mongoose = require("mongoose");
const MenuItemSchema = new mongoose.Schema({
    name : {
        type: String,
        require: true,
    },
    price : {
        type: Number,
        require: true,
    },

    category : {
        type: String,
        require: true,
    },
    image : {
        type: String,
        require: true,
    },

    description : {
        type: String,
        require: true,
    },
} , {timestamps:true});

const MenuItem = mongoose.model("MenuItem" , MenuItemSchema);

module.exports= MenuItem;