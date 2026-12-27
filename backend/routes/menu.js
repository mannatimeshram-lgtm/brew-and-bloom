const express = require("express");
const router = express.Router();
const mongoose = require("mongoose");
const MenuItem =  require("../models/menuItems");

router.get("/" , async (req , res) => {
    try {
         const items = await MenuItem.find();
        res.status(200).json(items);
    } catch (err) {
        console.log(err);
        res.status(500).json({ message: "Sorry !server issue."});
    }
})

module.exports = router; 