const moongose = require("mongoose");
const purchaseSchema = moongose.Schema({
  bookId: { type: String, required: true },

  bookName: { type: String, required: true },

  bookDesc: { type: String, required: true },

  bookImage: { type: String, required: true },

  buyerMail: { type: String, required: true },

  sellerMail: { type: String, required: true },

  price: { type: Number, required: true },

  discountPrice: { type: Number, required: true },
});
const purchaseModel = moongose.model("purchases", purchaseSchema);
module.exports = purchaseModel;
