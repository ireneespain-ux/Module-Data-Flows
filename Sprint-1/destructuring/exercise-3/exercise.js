let order = [
  { itemName: "Hot cakes", quantity: 1, unitPricePence: 232 },
  { itemName: "Apple Pie", quantity: 2, unitPricePence: 139 },
  { itemName: "Egg McMuffin", quantity: 1, unitPricePence: 280 },
  { itemName: "Sausage McMuffin", quantity: 1, unitPricePence: 300 },
  { itemName: "Hot Coffee", quantity: 2, unitPricePence: 100 },
  { itemName: "Hash Brown", quantity: 4, unitPricePence: 40 },
];



function printReceipt(order) {
  let Total = 0;

  console.log ("QTY  ITEM   TOTAL");

  order.forEach(({ itemName, quantity, unitPricePence }) => {
    
    const TOTAL = ((quantity*unitPricePence)/100);
    Total += TOTAL
    console.log(`${quantity}   ${itemName}   ${TOTAL}`);
  });
  console.log(`Total: ${Total.toFixed(2)}`)
}
printReceipt(order);