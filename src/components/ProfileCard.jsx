import React, { useState, useRef } from "react";
import "./ProfileCard.css"; // CSS file include karenge

export default function ProfileCard() {
  const [name, setName] = useState("");
  const [image, setImage] = useState(null);
  const [bgColor, setBgColor] = useState("#f0f0f0");

  const fileInputRef = useRef(null);

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      setImage(URL.createObjectURL(file));
    }
  };

  const handleCircleClick = () => {
    fileInputRef.current.click();
  };

  return (
    <div
      className="container"
      style={{ backgroundColor: bgColor }}
    >
      <div className="card">
        <div className="profile-pic">
          {image ? (
            <img src={image} alt="Profile" />
          ) : (
            <div className="placeholder">Upload</div>
          )}
           <input
            type="file"
            accept="image/*"
            ref={fileInputRef}
            style={{ display: "none" }}
            onChange={handleImageChange}
          />
        </div>
        <h2 className="name">{name || "Your Name Here"}</h2>

        <div className="controls">
          <input
            type="text"
            placeholder="Enter your name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="file"
            accept="image/*"
            onChange={handleImageChange}
          />

          <div className="color-picker">
            <label>Background:</label>
            <input
              type="color"
              value={bgColor}
              onChange={(e) => setBgColor(e.target.value)}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
