import { useState, useRef } from "react";
import Select from "react-select";
import { FaCamera } from "react-icons/fa";
import "./EditProfile.css";

const skillOptions = [
  { value: "HTML", label: "HTML" },
  { value: "CSS", label: "CSS" },
  { value: "JavaScript", label: "JavaScript" },
  { value: "React", label: "React" },
];

const locationOptions = [
  { value: "India", label: "India" },
  { value: "USA", label: "USA" },
  { value: "UK", label: "UK" },
];

const languageOptions = [
  { value: "English", label: "English" },
  { value: "Hindi", label: "Hindi" },
  { value: "Spanish", label: "Spanish" },
];

const customStyles = {
  control: (provided) => ({
    ...provided,
    padding: "2px",
    borderRadius: "12px",
    border: "1px solid #00000029",
    boxShadow: "none",
    backgroundColor: "#fff",
    minHeight: "44px",
    cursor: "pointer",
  }),
  multiValue: (provided) => ({
    ...provided,
    borderRadius: "6px",
    backgroundColor: "#e0e0e0",
    padding: "2px 6px",
  }),
  multiValueLabel: (provided) => ({
    ...provided,
    fontSize: "14px",
    color: "#333",
  }),
  multiValueRemove: (provided) => ({
    ...provided,
    cursor: "pointer",
    ":hover": {
      backgroundColor: "#ccc",
      color: "black",
    },
  }),
  menu: (provided) => ({
    ...provided,
    zIndex: 5,
  }),
};

const EditProfile = () => {
  const [skills, setSkills] = useState([]);
  const [locations, setLocations] = useState([]);
  const [languages, setLanguages] = useState([]);
  const [active, setActive] = useState(true);
  const [preview, setPreview] = useState(null);

  const fileInputRef = useRef(null);

  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setPreview(imageUrl);
    }
  };

  return (
    <div className="edit-profile-container">
      {/* Header */}
      <div className="edit-profile-header">
        <h2>Edit Profile</h2>
        <button className="save-btn">Save Changes</button>
      </div>

      <div className="edit-profile-body">
        {/* Profile Picture */}
        <div className="profile-pic-upload">
          <div className="profile-pic-circle" onClick={() => fileInputRef.current.click()}>
            {preview ? (
              <img src={preview} alt="Profile Preview" className="preview-img" />
            ) : (
              <FaCamera className="camera-icon" />
            )}
            <input
              type="file"
              accept="image/*"
              ref={fileInputRef}
              onChange={handleFileChange}
              style={{ display: "none" }}
            />
          </div>
        </div>

        {/* Form */}
        <div className="edit-profile-form">
          <div className="input-row">
            <div className="input-group">
              <label>Full Name</label>
              <input type="text" placeholder="Enter your full name" />
            </div>
            <div className="input-group">
              <label>Skill</label>
              <Select
                options={skillOptions}
                isMulti
                value={skills}
                onChange={setSkills}
                styles={customStyles}
                components={{ IndicatorSeparator: () => null }}
              />
            </div>
          </div>

          <div className="input-row">
            <div className="input-group">
              <label>Location</label>
              <Select
                options={locationOptions}
                isMulti
                value={locations}
                onChange={setLocations}
                styles={customStyles}
                components={{ IndicatorSeparator: () => null }}
              />
            </div>
            <div className="input-group">
              <label>Language</label>
              <Select
                options={languageOptions}
                isMulti
                value={languages}
                onChange={setLanguages}
                styles={customStyles}
                components={{ IndicatorSeparator: () => null }}
              />
            </div>
          </div>

          <div className="toggle-group">
            <label>Active</label>
            <label className="switch">
              <input
                type="checkbox"
                checked={active}
                onChange={() => setActive(!active)}
              />
              <span className="slider"></span>
            </label>
          </div>
        </div>
      </div>

      {/* About Me */}
      <div className="input-group full-width">
        <label>About me</label>
        <textarea placeholder="Write about yourself..."></textarea>
      </div>
    </div>
  );
};

export default EditProfile;
