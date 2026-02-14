const mongoose = require('mongoose');
const dotenv = require('dotenv');
const argon2 = require('argon2');
const User = require('./models/User'); // Adjust path if necessary
const connectDB = require('./config/db');

dotenv.config();

connectDB();

const seedData = async () => {
    try {
        // Hash password
        const hashedPassword = await argon2.hash('password123');

        // Check if admin exists and update, or create new
        let adminUser = await User.findOne({ email: 'admin@ecumaster.com' });

        if (adminUser) {
            adminUser.password = hashedPassword;
            adminUser.role = 'ADMIN'; // Ensure role is ADMIN
            await adminUser.save();
            console.log('Admin user updated successfully');
        } else {
            adminUser = await User.create({
                name: 'Admin User',
                email: 'admin@ecumaster.com',
                password: hashedPassword,
                role: 'ADMIN',
                avatarUrl: 'https://ui-avatars.com/api/?name=Admin+User&background=0D8ABC&color=fff'
            });
            console.log('Admin user created successfully');
        }

        // Optional: Add some dummy data for other collections if needed later

        process.exit();
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

seedData();
