const mongoose = require('mongoose');

const connectDB = async () => {
    try {
        const conn = await mongoose.connect(process.env.MONGO_URI);
        console.log(`MongoDB Connected: ${conn.connection.host}`);
        process.env.DB_STATUS = 'connected';
    } catch (error) {
        console.error(`Error: ${error.message}`);
        console.log("Running in Mock Mode (Database Disconnected)");
        process.env.DB_STATUS = 'disconnected';
    }
};

module.exports = connectDB;
