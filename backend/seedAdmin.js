
require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const User = require("./models/User");

const seedAdmin = async () => {
    try {
        if (
            !process.env.MONGO_URI ||
            !process.env.ADMIN_EMAIL ||
            !process.env.ADMIN_PASSWORD ||
            !process.env.JWT_SECRET
        ) {
            throw new Error("Required environment variables are missing.");
        }

        if (process.env.ADMIN_PASSWORD.length < 12) {
            throw new Error("Admin password must be at least 12 characters.");
        }

        await mongoose.connect(process.env.MONGO_URI);

        const email = process.env.ADMIN_EMAIL.toLowerCase().trim();

        const existingAdmin = await User.findOne({ email });

        if (existingAdmin) {
            console.log("Admin already exists.");
            return;
        }

        const hashedPassword = await bcrypt.hash(
            process.env.ADMIN_PASSWORD,
            12
        );

        await User.create({
            name: process.env.ADMIN_NAME || "Portfolio Admin",
            email,
            password: hashedPassword,
            role: "admin"
        });

        console.log("Admin account created successfully!");
    } catch (error) {
        console.error("Admin seed failed:", error.message);
        process.exitCode = 1;
    } finally {
        await mongoose.disconnect();
    }
};

seedAdmin();
