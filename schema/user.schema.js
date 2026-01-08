const { Schema, model } = require("mongoose");

const UserSchema = new Schema(
  {
    username: {
      type: String,
      required: [true, "Username kiritilishi shart"],
      unique: true,
      trim: true,
      minlength: [3, "Username kamida 3 ta belgidan iborat bo‘lsin"],
      maxlength: [30, "Username 30 ta belgidan oshmasin"],
      match: [/^[a-zA-Z0-9_]+$/, "Faqat harf, raqam va _ ishlatiladi"]
    },

    email: {
      type: String,
      required: [true, "Email kiritilishi shart"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Email formati noto‘g‘ri"
      ]
    },

    password: {
      type: String,
      required: [true, "Password kiritilishi shart"],
      minlength: [6, "Password kamida 6 ta belgidan iborat bo‘lsin"],
      select: true
    },

    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user"
    },

    isVerified: {
      type: Boolean,
      default: false
    },

    otp: {
      type: String,
      default: null
    },

    otpTime: {
      type: Number,
      default: null
    }
  },
  {
    timestamps: true,
    versionKey: false
  }
);

const userSchema = model("User", UserSchema);


module.exports = userSchema
