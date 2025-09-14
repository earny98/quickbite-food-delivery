import mongoose from "mongoose";

const userSchema = new mongoose.Schema(
  {
    fullName: {
      type: String,
      require: true,
    },
    email: {
      type: String,
      require: true,
      unique: true
    },
    password: {
        type: String,
    },
    mobile: {
        type: String,
        require: true
    },
    role: {
        type: String,
        enum:["user","owner","deliveryBoy"],
        require: true
    }
  },
  { timestamps }
);


const User = mongoose.model("User",userSchema)
export default User

// mongoose.connect = to connect with db
//mongoose.Schema = to create schema
//mongoose.model(modelname) = to create a model