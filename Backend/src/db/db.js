const moongoose = require("mongoose");

async function connectDB() {
  await moongoose.connect(
    process.env.MONGO_URI,
  );
  console.log("Connected to DB");
}

module.exports = connectDB;
