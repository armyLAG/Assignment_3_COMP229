
import mongoose from "mongoose";
import User from "./server/models/user.model.js";
import config from "./config/config.js";

const resetAdmin = async () => {
  try {
    await mongoose.connect(config.mongoUri);

    let admin = await User.findOne({
      email: "admin@portfolio.com",
    });

    if (!admin) {
      admin = new User({
        name: "Portfolio Admin",
        email: "admin@portfolio.com",
      });
    }

    admin.password = "Admin123!";
    admin.role = "admin";

    await admin.save();

    console.log("Admin account ready!");
    console.log("Email: admin@portfolio.com");
    console.log("Password: Admin123!");
    console.log("Role: admin");
  } catch (error) {
    console.log("Error:", error);
  } finally {
    await mongoose.disconnect();
  }
};

resetAdmin();
