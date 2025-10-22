import mongoose from "mongoose";

const Userschema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true, // ✅ fixed
    },
    email: {
      type: String,
      required: true, // ✅ fixed
      unique: true,
    },
    password: {
      type: String,
       // optional but usually best to enforce
    },
    card: {
      type: Object,
      default: {},
    },
  },
  {
    timestamps: true,
    minimize: true,
  }
);

const User = mongoose.model("User", Userschema);

export default User;
