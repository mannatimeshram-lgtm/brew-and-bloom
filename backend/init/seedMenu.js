const mongoose = require("mongoose");
const MenuItem =  require("../models/menuItems");
const items = [
    {name: "Grilled Veg Sandwich" , price: 129 , category : "snacks" , image : "https://i.pinimg.com/736x/ad/78/1b/ad781bec9d702a569a67d6e41c7ff362.jpg" , description : " Fresh vegetable, creamy spread and melted cheese grilled between golden toasted bread."},
    {name: "Paneer Tikka Sandwich" , price: 179 , category : "snacks" , image : "https://i.pinimg.com/736x/5c/a7/3c/5ca73c2466419f9507db6ba75984777b.jpg" , description : "Spiced paneer, crunchy vegetables and mint mayo packed into perfectly grilled bread."},
    {name: "Peri Peri Fries" , price: 129 , category : "snacks" , image : "https://i.pinimg.com/736x/42/b5/c6/42b5c6321813adef44ae901d45953718.jpg" , description : " Crispy golden fries tossed in a spicy peri pri seasoning, perfect for a snack cravings."},

    {name: " Oreo Shake" , price: 189 , category : "cold" , image : "https://i.pinimg.com/736x/89/4a/3b/894a3b0ebe05482cc0ae5f3116c5dad9.jpg" , description : " Creamy vanilla ice cream blended with crunchy Oreo cookies and topped with chocolate drizzle."},
    {name: "Iced Caramel Latte" , price: 189 , category : "cold" , image : "https://i.pinimg.com/1200x/ca/44/64/ca4464515ef2212c53eda5beae2f5ed8.jpg" , description : "Freshly brewed espresso poured over chilled milk, ice and a sweet caramel swirl."},
    {name: "Classic Cold Coffee" , price: 149 , category : "cold" , image : "https://i.pinimg.com/1200x/ec/45/ec/ec45ec13e454cb58074d682cb3e191ba.jpg" , description : " Chilled coffee blended with creamy milk and ice for a refreshing cafe favorite."},

    {name: "Espresso" , price: 149 , category : "hot" , image : "https://i.pinimg.com/736x/bb/c8/51/bbc8517fef50d8e65a920505a6c63f61.jpg" , description : "Rich, bold shot of pure  Italian espresso. Perfectly extracted for maximum flavor and aroma."},
    {name: "Latte" , price: 159 , category : "hot" , image : "https://i.pinimg.com/736x/e2/00/a0/e200a0fded9d29a77fa5c5790794f403.jpg" , description : " Smooth and creamy latte with perfectly steamed milk. Mild yet flavorful coffee experience."},
    {name: "Cappuccino" , price: 149 , category : "hot" , image : "https://i.pinimg.com/736x/a6/34/1e/a6341ead96469ab54bd3446b709e1a1c.jpg" , description : "Classic Italian Cappuccino with velvety steamed milk and a perfect layer of microfoam."},

    {name: "Chocolate Brownie " , price: 129 , category : "desserts" , image : "https://i.pinimg.com/736x/78/54/2b/78542bed0289e9fe94a0ec7b9f5fcd0c.jpg" , description : "A rich, fudgy, chocolate brownie with a soft centre and an irresistible chocolate flavour."},
    {name: "Blueberry Cheesecake" , price: 199 , category : "desserts" , image : "https://i.pinimg.com/1200x/14/53/07/1453079c7e60774dd9c7cea2d38fc104.jpg" , description : "Creamy cheesecake on a buttery biscuit base, topped with sweet and tangy blueberry sauce."},
    {name: "Chocolate Croissant" , price: 129 , category : "desserts" , image : "https://i.pinimg.com/736x/67/e0/41/67e0412090a4315e346267341eda8349.jpg" , description : " Flaky, buttery pastry filled with smooth melted chocolate for a perfect sweet bite."},
]

async function seedMenu(){
    try{
        await mongoose.connect('mongodb://127.0.0.1:27017/Brew&Bloom');
        await MenuItem.deleteMany({});
        await MenuItem.insertMany(items);
        console.log("Menu added");
    } catch (err) {
        console.log(err);
    }
    await mongoose.disconnect();
}
seedMenu();