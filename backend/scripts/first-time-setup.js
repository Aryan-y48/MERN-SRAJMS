const Admin = require("../models/details/admin-details.model");
const bcrypt = require("bcrypt");
const mongoose = require("mongoose");
require("dotenv").config();

async function createInitialAdmin() {
  try {
    await mongoose.connect(
      process.env.MONGODB_URI || "mongodb://localhost:27017/college-management"
    );
    
    const existingAdmin = await Admin.findOne({ email: "admin@college.com" });
    if (existingAdmin) {
      console.log("Default admin already exists");
      return;
    }

    const hashedPassword = await bcrypt.hash("admin123", 10);
    await Admin.create({
      firstName: "System",
      lastName: "Admin",
      email: "admin@college.com",
      phone: "1000000000",
      password: hashedPassword,
      employeeId: 1,
      status: "active",
      salary: 0,
      joiningDate: new Date(),
      designation: "System Administrator",
      dob: new Date("1980-01-01"),
      gender: "male",
      country: "India",
      pincode: "000000",
      state: "State",
      city: "City",
      address: "College Address"
    });
    
    console.log("Default admin created successfully!");
    console.log("Email: admin@college.com");
    console.log("Password: admin123");
  } catch (error) {
    console.error("Setup error:", error);
  } finally {
    mongoose.disconnect();
  }
}

createInitialAdmin();
