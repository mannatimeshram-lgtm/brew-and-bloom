const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const Order =  require("../models/orderBAck");

// customer order krte wkt
router.post("/", async (req , res) =>{
    try{
        const {items} = req.body;

        if (!items || items.length ===0 ) {    //checks   -> empty cart still counts [] thus checking by length also 
            return res.status(400).json({message: "Please fill your cart!"});
        }

        const total = items.reduce( (sum,item) => sum + (item.price* item.qty) , 0)+50;
        
        await Order.create({items , total});

         res.status(201).json({     //reply
            message: "Order placed!",
        });

    } catch (err) {
        console.log(err);
        res.status(500).json({message:"Error to load orders.!"});
    }
})

//admin ko order show honge 
router.get("/", async (req , res) =>{
    try{
        const CustoItems = await Order.find().sort( { createdAt:-1});

        res.status(200).json(CustoItems);
    } catch (err) {
        console.log(err);
        res.status(500).json({message:"Error to load customers orders.!"});
    }
})

// to show serving status of id by admin
router.patch("/:id" , async( req , res )=> {
    try{
        const {id} = req.params;
        const data = await Order.findByIdAndUpdate(id , {status :"Served"})

        res.status(200).json({  message :`${id} Served!`});

    } catch (err){
        console.log(err);
        res.status.json(500)({ message: "Patching issue!"});
    }
})

module.exports = router;
