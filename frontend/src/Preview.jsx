import React, { useRef, useState } from "react";
import './login.css';
import axios from "axios";

function Preview({ profile, setProfile }) {
  const fileInputRef = useRef(null);
  const [uploading, setUploading] = useState(false);

  const handleFileChange = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    setUploading(true);

    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "profiles"); // ✅ Replace with your actual unsigned upload preset

    try {
      const res = await axios.post(
        "https://api.cloudinary.com/v1_1/diedrm5po/image/upload", // ✅ Replace with your Cloud name
        formData
      );

      console.log("🌤️ Cloudinary Upload Response:", res.data);
      setProfile(res.data.secure_url);
    } catch (err) {
      console.error("❌ Cloudinary Upload Failed:", err);
      alert("Failed to upload image. Try again.");
    } finally {
      setUploading(false);
    }
  };

  const triggerFileInput = () => {
    fileInputRef.current.click();
  };

  return (
    <div className="profile-wrapper">
      <div className="profile-pic-container">
        <img
          src={profile || "https://uploads.onecompiler.io/42sryw8q2/42sryuhsc/c0749b7cc401421662ae901ec8f9f660.jpg"}
          alt="Profile"
          className="profile-pic"
        />
        <button className="camera-icon" onClick={triggerFileInput} title="Upload">
          {uploading ? "⏳" : "📷"}
        </button>
        <input
          type="file"
          accept="image/*"
          ref={fileInputRef}
          onChange={handleFileChange}
          className="hidden-file-input"
        />
      </div>
    </div>
  );
}

export default Preview;
