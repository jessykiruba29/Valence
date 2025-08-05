import express from 'express';
import router from './routes/auth.route.js';
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import cors from 'cors';
import message from './routes/message.route.js';
import cookieParser from 'cookie-parser';
import {app,server} from "./lib/socket.js";


dotenv.config();


app.use(express.json({limit:'5mb'}));
app.use(express.urlencoded({ extended: true }));
app.use(cors({
  origin: 'http://localhost:5173', // allow frontend origin
  credentials: true                // allow cookies
}));
app.use(cookieParser()); 


app.use('/auth',router);// so when we use prefix auth/signup or login, we get the required.
app.use('/message',message);




const connectDB = async () => {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log('✅ MongoDB connected');
  } catch (err) {
    console.error('❌ MongoDB connection error:', err.message);
    process.exit(1); // Exit if DB connection fails
  }
};



const startServer = async () => {
  await connectDB();
  const PORT = process.env.PORT ||6002;
  server.listen(PORT, () => {
    console.log(`Server started at http://localhost:${PORT}`);
  });
};
startServer();





