const mongoose = require("mongoose");

const orderSchema = new mongoose.Schema( {
    items : [ { name: String , price : Number , qty : Number}] ,  //what was ordered -> []->means one ordeer can hold many items.
    total : Number,        //amount to pay
    status : { type : String , default: "Pending"},    //admin changes this
} , { timestamps : true});

module.exports =  mongoose.model("Order" , orderSchema);