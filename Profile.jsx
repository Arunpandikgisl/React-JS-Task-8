import React, { useState, useRef, useContext } from "react";
import { ThemeContext } from "./App";
import  "./Style.css";

function Profile() {
  const { theme, toggleTheme } = useContext(ThemeContext);

  const [profileImage, setProfileImage] = useState(null);
  const fileInputRef = useRef(null);

  const handleImageUpload = (event) => {
    const file = event.target.files[0];
    if (file) {
      setProfileImage(URL.createObjectURL(file));
    }
  };

  const openFileInput = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={`container ${theme}`}>
      <h2>Profile</h2>

      <img
        src={profileImage || "https://via.placeholder.com/150"}
        alt="Profile"
        className="profile-img"
      />

      <button onClick={openFileInput}>Upload Image</button>

      <input
        type="file"
        ref={fileInputRef}
        onChange={handleImageUpload}
        hidden
      />

      <button onClick={toggleTheme}>Toggle Theme</button>
    </div>
  );
}

export default Profile;
