import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import User from '../models/user.model.js';
import bcryptjs from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { v2 as cloudinary } from 'cloudinary';
import { protect } from '../mw/auth.middleware.js';



const router = express.Router();
dotenv.config();

cloudinary.config({ 
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME, 
  api_key: process.env.CLOUDINARY_API_KEY, 
  api_secret: process.env.CLOUDINARY_API_SECRET 
});

//password hashing
async function hashPassword(password){
  const res=await bcryptjs.hash(password,10);
  return res;
}
//comparing pwd
async function comparePassword(userPassword,hashedPassword){
  const res=await bcryptjs.compare(userPassword,hashedPassword);
  return res;
}

router.get('/me', protect, async(req, res) => {
  
  res.json({ _id: req.user._id, email:req.user.email,name: req.user.name,profile:req.user.profile });
});


router.get("/test-push",protect, async (req, res) => {
  try {
    const user1 = await User.findOne({ email: "jess@gmail.com" });
    const user2 = await User.findOne({ email: "user@gmail.com" });

    if (!user1 || !user2) {
      return res.status(404).json({ message: "Users not found" });
    }

    if (!user1.texted.includes(user2._id)) {
      user1.texted.push(user2._id);
      await user1.save();
    }

    res.json({ message: "User pushed to texted successfully", user1 });
  } catch (err) {
    console.error("Test push error:", err.message);
    res.status(500).json({ message: err.message });
  }
});


//--(^-^)-----updating profile pic
// Update profile route (keep only one)
router.put('/update-profile', protect, async (req, res) => {
  try {
    const { image } = req.body;
    
    if (!image) {
      return res.status(400).json({ message: "Image is required" });
    }

    // Upload to Cloudinary
    const result = await cloudinary.uploader.upload(image, {
      folder: "profile_pics",
      allowed_formats: ['jpg', 'png', 'jpeg'],
      transformation: [{ width: 200, height: 200, crop: 'thumb' }]
    });

    // Update user
    const updatedUser = await User.findByIdAndUpdate(
      req.user._id,
      { profile: result.secure_url },
      { new: true }
    ).select('-password -token');

    return res.json({
      message: "Profile updated successfully",
      profile: updatedUser.profile
    });

  } catch (error) {
    console.error("Profile update error:", error);
    return res.status(500).json({ 
      message: "Failed to update profile",
      error: error.message 
    });
  }
});

router.post("/signup", async (req, res) => {
  try {
    const { name, email, password, profile } = req.body;
    console.log("Incoming signup data:", req.body);

    
    // Check if user already exists
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(400).json({ success: false, error: "User already exists. Please login." });
    }

    

    const user = await User.create({
      name,
      email,
      password,
      profile,
    });

    res.status(201).json({
      success: true,
      message: "User created successfully",
      user: {
        name: user.name,
        email: user.email,
        profile: user.profile
      }
    });

  } catch (err) {
    console.error("Signup Error:", err);
    res.status(500).json({
      success: false,
      error: err.message || "Something went wrong"
    });
  }
});


router.get('/texted', protect, async (req, res) => {
  try {
    const user = await User.findById(req.user._id).populate("texted", "-password");
    res.status(200).json(user.texted); // sends sidebar users for the logged-in user
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

//login
router.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const db_user = await User.findOne({ email });
    if (!db_user) {
      return res.status(404).json({ message: "User not found" });
    }

    const isMatch = await comparePassword(password, db_user.password);
    if (!isMatch) {
      return res.status(401).json({ message: "Invalid credentials" });
    }

    // ✅ Generate a new token using user._id
    const token = jwt.sign(
      { _id: db_user._id },
      process.env.JWT_SECRET,
      { expiresIn: "1d" }
    );


    // ✅ Set cookie
    res.cookie("jwt", token, {
      maxAge: 24 * 60 * 60 * 1000, // 1 day
      httpOnly: true,
      sameSite: "strict", // optional
      secure: false,       // required in production over HTTPS
    });

    res.send("Logged in successfully");
    
  } catch (error) {
    console.log("Login error:", error);
    res.status(500).send("Login failed: " + error.message);
  }
});





export default router;