import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true
    },
    email: {
      type: String,
      required: true,
      unique: true
    },
    password: {
      type: String,
      required: true
    },
    imageUrl: {
      type: String,
      default: '/default-avatar.png'
    },
    cartItems: {
      type: Object,
      default: {}
    }
  },
  {
   minimize: false,
   timestamps: true
  }
);

const User = mongoose.models.User || mongoose.model("User", userSchema);

export default User