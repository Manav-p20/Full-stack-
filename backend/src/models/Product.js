const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, maxlength: 100 },
    price: { type: Number, required: true, min: 1 },
    image: { type: String, required: true, trim: true, maxlength: 2000 },
    category: { type: String, trim: true, default: "", maxlength: 50 },
    description: { type: String, trim: true, default: "", maxlength: 1000 },
    stock: { type: Number, default: 0, min: 0 },
  },
  { timestamps: true },
);

// Frontend uses `id`, not `_id`
productSchema.set("toJSON", {
  virtuals: true,
  versionKey: false,
  transform: (_, ret) => {
    delete ret._id;
  },
});

module.exports = mongoose.model("Product", productSchema);
