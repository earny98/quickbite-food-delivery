import mongoose from "mongoose";


const connectDb = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URL);
    console.log("DB Connected");
  } catch (error) {
    console.log("Db error");
  }
};

export default connectDb

// moongoos we used to connect it with database
// inside database we have a connect function as moongoose
