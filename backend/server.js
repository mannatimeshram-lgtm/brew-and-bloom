
const mongoose = require("mongoose");
const express = require("express");
const Customer =  require("./models/customer");
const cors = require("cors");
const customerRoutes = require("./routes/customerRegister");
const customerLoginRoute = require("./routes/customersLogin");
const MenuItems = require("./routes/menu");
const order = require("./routes/order");
const connectDB = require("./init/db");

const app = express();
app.use(cors());
app.use(express.json());
app.use("/api/customers", customerRoutes);
app.use("/api/customers", customerLoginRoute);
app.use("/api/menu", MenuItems);
app.use("/api/orders", order);


app.get("/" , (req, res)=>{
    console.log("Printed");
    res.send("Hi, Brew & Bloom");
})

connectDB().then( () => { //we dont want our backend files accepting server req before DB is ready
    app.listen( 8080 , () =>{
    console.log("Brew &  Bloom Server is running on port 8080...");
});
}) .catch ( (err) => {
    console.log("Database connection failed: " , err);
})