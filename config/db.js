const mongoose = require("mongoose");

const connectDB = async () => {
  try {
    await mongoose.connect("", {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    console.log("✅ MongoDB Connected Successfully!");
  } catch (err) {
    console.error("❌ MongoDB Connection Failed:", err.message);
    process.exit(1);
  }
};

module.exports = connectDB;

//mongodb+srv://sdkarthikesh:spfavkk15@clusterkarthikesh.e11rhfm.mongodb.net/?appName=Clusterkarthikesh

