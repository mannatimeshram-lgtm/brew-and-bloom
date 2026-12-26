const mongoose = require("mongoose");
const customerSchema = new mongoose.Schema({
    name : {
        type: String,
        require: true,
    },
    email : {
        type: String,
        require: true,
        unique:true,
        lowercase: true,
    },

    password : {
        type: String,
        require: true,
    },
    name : {
        type: String,
        require: true,
    },

    phone : {
        type: Number,
        require: true,
    },
} , {timestamps:true});

const Customer = mongoose.model("Customer" , customerSchema);

module.exports= Customer;