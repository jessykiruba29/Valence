import { useRef, useState } from "react";
import { Chats } from "./Chats";
import "./chatwin.css";

const MsgInp= () => {
  const [text, setText] = useState("");
  const [imagePreview, setImagePreview] = useState(null);
  const fileInputRef = useRef(null);
  const { sendMessage } =Chats();

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file && file.type.startsWith("image/")) {
      const reader = new FileReader();
      reader.onloadend = () => setImagePreview(reader.result);
      reader.readAsDataURL(file);
    } else {
      alert("Please select a valid image file.");
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    if (fileInputRef.current) fileInputRef.current.value = "";
  };
  const myId=Chats.getState().myId;


 const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!text.trim() && !imagePreview) return;
    const messageData={
      text:text.trim(),
      image:imagePreview,
      sender:myId,
      receiver:Chats.getState().selectedUser._id,
    };
    try {
      
      await Chats.getState().sendMessage(messageData);
      //Chats.getState().addMessage(messageData);

      setText("");
      removeImage();
    } catch (err) {
      console.error("Message failed:", err);
      alert("Failed to send message.");
    }
  };




  return (
    <>
    {imagePreview && (
        <div className="image-preview-box">
          <div className="image-wrapper">
            <img src={imagePreview} alt="Preview" />
            <button onClick={removeImage} className="remove-btn" type="button">
              ✖
            </button>
          </div>
        </div>
      )}
    <div className="message-input-container">
      

      <form onSubmit={handleSendMessage} className="message-form">
        <div className="input-group">
          <input
            type="text"
            placeholder="Type a message..."
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            onChange={handleImageChange}
            style={{ display: "none" }}
          />
          <button
            type="button"
            className={`image-btn ${imagePreview ? "active" : ""}`}
            onClick={() => fileInputRef.current?.click()}
          >
            🖼️
          </button>
        </div>
        <button
          type="submit"
          className="send-btn"
          disabled={!text.trim() && !imagePreview}
        >
          ➤
        </button>
      </form>
    </div>
    </>
  );
};

export default MsgInp;
