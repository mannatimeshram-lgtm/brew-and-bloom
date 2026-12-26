const mongoose = require("mongoose");
const MONGO_Url ='mongodb://127.0.0.1:27017/Brew&Bloom';

main().then ( () =>{
    console.log("Conneted to DB..");
}).catch((err) =>{
    console.log(err);
});
async function main() {
    await mongoose.connect(MONGO_Url);
}

module.exports = main;