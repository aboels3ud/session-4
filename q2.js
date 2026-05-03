// ===== Session 04 - Exercise 2 =====
// Create a product object with methods

const product = {
  name: "Laptop",
  price: 15000,
  currency: "EGP",
  inStock: true,
  discount: 0.1, // 10%

  getDiscountedPrice: function () {
    return this.price - this.price * this.discount;
  },

  displayInfo: function () {
    return `
Product: ${this.name}
Original Price: ${this.price} ${this.currency}
Discounted Price: ${this.getDiscountedPrice()} ${this.currency}
In Stock: ${this.inStock ? "Yes" : "No"}
    `.trim();
  },
};

console.log(product.displayInfo());
