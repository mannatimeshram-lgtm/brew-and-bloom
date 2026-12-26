
const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const Customer =  require("../models/customer");

router.post("/login", async (req, res) => {

    try{
        // 1.email & password from req.body
        const {email, password } = req.body;  
        // 2. if either is missing , rreply 400;
        if(email == null || password == null){
            res.status(400).json({ message: "Incomplete information "});
        }
        // 3.find customer by email; if non reply 401
        const customer = await Customer.findOne({email});
         if(!customer){
            res.status(401).json({message:"Wrong email or password."})
         }
        // 4.compare password with bcrypt; if non reply 401
        const isMatch = await bcrypt.compare(password , customer.password);   //password : u just typed , customer.password : stored at DB in hash format 
        if( !isMatch){
             res.status(401).json({message:"password not matched"})
        }

        // 5.reply 200 with message & customers name 
         res.status(201).json({     //reply
            message:`Welcome,${customer.name}!`});

    } catch (err){
        res.status(500).json({
            message: "Login failed"});
    }

})

module.exports = router; 