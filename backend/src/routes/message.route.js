import express from 'express';
import { connectDB } from '../config/db.js';
import dotenv from 'dotenv';
import cors from 'cors';
import Message from '../models/message.model.js';
import User from '../models/user.model.js';
import {v2 as cloudinary} from 'cloudinary';
import { protect} from '../mw/auth.middleware.js';
import mongoose from 'mongoose';

//prefixed by message/
// display of users, and the messages for each
const message=express.Router();
dotenv.config();

//getting all users
message.get('/users',protect,async(req,res)=>{
    try{
        const my_id=req.user._id;
        const filtered=await User.find({_id:{$ne:my_id}}).select("-password");
        res.status(200).json(filtered);

    }catch(error){
        console.log("error in getting users",error.message);

    }
});

message.get('/:id', protect, async (req, res) => {
  try {
    const userInChat = req.params.id;
    const me = req.user._id;

    if (!me || !userInChat) {
      return res.status(400).json({ error: "Sender or receiver missing" });
    }

    // Optional: Validate if they are valid ObjectIds
    if (!mongoose.Types.ObjectId.isValid(me) || !mongoose.Types.ObjectId.isValid(userInChat)) {
      return res.status(400).json({ error: "Invalid user ID(s)" });
    }

    console.log("Fetching messages between:", me, "and", userInChat);

    const messages = await Message.find({
      $or: [
        { sender: me, receiver: userInChat },
        { sender: userInChat, receiver: me }
      ]
    });

    res.status(200).json(messages);

  } catch (error) {
    console.log("Error getting messages:", error.message);
    res.status(500).json({ error: "Failed to fetch messages" });
  }
});


//sending msg to that id.
message.post('/send/:id',protect,async(req,res)=>{
    const senderId = req.user._id;
  const receiverId = req.params.id;
  const { text,image } = req.body;

  try {
    // send message logic
    const newMsg = await Message.create({
      sender: senderId,
      receiver: receiverId,
      text,
      image,
    });

    // ✅ Add receiver to sender's texted[] if not already there
    const senderUser = await User.findById(senderId);
    if (!senderUser.texted.includes(receiverId)) {
      senderUser.texted.push(receiverId);
      await senderUser.save();
    }
    const receiverUser = await User.findById(receiverId);
    if (!receiverUser.texted.includes(senderId)) {
      receiverUser.texted.push(senderId);
      await receiverUser.save();
    }

    res.status(200).json(newMsg);
  } catch (err) {
    console.error("Send message error:", err.message);
    res.status(500).json({ message: "Message send failed" });
  }
});


export default message;