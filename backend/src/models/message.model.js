import mongoose from "mongoose";

const messageSchema = new mongoose.Schema({
  sender: {
    type: mongoose.Schema.Types.ObjectId,
    ref:"User",
    required: true,
    
  },
  receiver: {
    type: mongoose.Schema.Types.ObjectId,
    required: true,
    ref:"User",
  },

 text: {
    type: String,
    
  },
  image:{
    type:String,
    
    
  }
}, {
  timestamps: true // optional, tracks createdAt and updatedAt
});

const Message = mongoose.model("Message", messageSchema);
export default Message;
