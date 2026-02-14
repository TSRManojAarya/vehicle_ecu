const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        let uri = process.env.MONGO_URI || 'mongodb://localhost:27017/ecu-master';
        if (process.env.NODE_ENV === 'test') {
            uri = process.env.MONGO_URI_TEST || 'mongodb://localhost:27017/ecu-master-test';
        }
        const conn = await mongoose.connect(uri, {
            // Use new defaults
        });

        console.log(`MongoDB Connected: ${conn.connection.host}`);
    } catch (error) {
        console.error(`Error: ${error.message}`);
        process.exit(1);
    }
};

module.exports = connectDB;
