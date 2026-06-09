console.log("file caricato");

const prices = [10, 50, 40, 30];
const discount = 20;

const newPrices = prices.map(price => price - (price * discount / 100));

console.log(newPrices);


