import { Schema, model } from "mongoose";

const menuItemSchema = new Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String },
    category: {
      type: String,
      required: true,
      enum: ["Appetizer", "Main Course", "Dessert", "Beverage"],
    },
    price: { type: Number, required: true, min: 0 },
    ingredients: [{ type: String }],
    isAvailable: { type: Boolean, default: true },
    preparationTime: { type: Number },
    imageUrl: { type: String },
  },
  { timestamps: true }
);

// 🔥 TEXT INDEX for search
menuItemSchema.index({
  name: "text",
  ingredients: "text",
});

export default model("MenuItem", menuItemSchema);