import mongoose from "mongoose";

const connect = async () => {
  try {
    mongoose.connect(process.env.MONGO_URL!);
    const connection = mongoose.connection;
    connection.on("connected", () => {
      console.log("Mongo db connected succesfully");
    });
    connection.on("error", (err) => {
      console.log("Mongo Db connection Error" + err);
      process.exit();
    });
  } catch (error) {
    console.log(error);
  }
};

export default connect;

//connected / error is a event name
// we use ! because otherwise it returns as undefined so we use ! to avoid undfined and accept it as string
