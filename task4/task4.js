//  Product Warranty Expiry
document.getElementById("warrantyBtn").addEventListener("click", function() {
  //  Get today's date (purchase date)
  let purchaseDate = new Date();

  // Copy purchase date to calculate expiry
  let expiryDate = new Date(purchaseDate);

  // Add 2 years using setFullYear()
  expiryDate.setFullYear(expiryDate.getFullYear() + 2);

  // Print results
  document.getElementById("purchaseDate").textContent =
    "Purchase Date: " + purchaseDate.toDateString();

  document.getElementById("expiryDate").textContent =
    "Warranty Expiry: " + expiryDate.toDateString();
});