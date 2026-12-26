const express = require("express");
const router = express.Router();
const bcrypt = require("bcryptjs");
const Customer =  require("../models/customer");


// Customer Registration
router.post("/register", async (req, res) => {
    try {
        const { name, email, password, phone } = req.body;  //receives

        if (!name || !email || !password) {    //checks
            return res.status(400).json({message: "Please fill all required fields"});
        }

        const existingCustomer = await Customer.findOne({ email });

        if (existingCustomer) {
            return res.status(409).json({message: "Email already registered" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);   //work

        const newCustomer = new Customer({     //save
            name,
            email,
            password: hashedPassword,
            phone
        });

        await newCustomer.save();

        res.status(201).json({     //reply
            message: "Registration successful"
        });

    } catch (error) {
        res.status(500).json({
            message: "Registration failed",
            error: error.message
        });
    }
});

module.exports = router;
