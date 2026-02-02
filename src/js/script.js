const prompt = require("prompt-sync")();

const menu = [
    {name: "Spaghetti Bolognese", price: 7000},
    {name: "Alfredo Pasta", price: 8000},
    {name: "Chinese Chicken Sauce", price: 9000}
]

for (let i=0; i < menu.length; i++){
    let quantity = parseInt(prompt(`How many ${menu[i].name} do you want?: `));
    
    let totalCost = quantity * menu[i].price;

    console.log(`Total cost for ${menu[i].name}: ₦${totalCost}`);
}