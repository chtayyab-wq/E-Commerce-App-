import mongoose from "mongoose";

const connectDB = async (uri) => {
  if (!uri) throw new Error("MONGO_URI not provided");
  const conn = await mongoose.connect(uri, {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  });
  console.log(`MongoDB connected: ${conn.connection.host}`);
};

export default connectDB;

