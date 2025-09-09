import { FaMapMarkerAlt, FaLanguage, FaGlobe } from "react-icons/fa";
import profile from '../assets/profile-pic.png';
import cyberBadge from '../assets/cyber.png';
import { useNavigate } from "react-router-dom";

const ProfileHeader = () => {
    const navigate = useNavigate();
    return (
        <>
            {/* Top Header */}
            <div className="profile-header">
                <h2>Profile</h2>
                <div className="profile-actions">
                    <button className="btn-outline" onClick={() => navigate("/edit-profile")}>
                        Edit Profile
                    </button>
                    <button className="btn-outline">Share</button>
                </div>
            </div>

            {/* Info Section */}
            <div className="profile-info">
                <div className="profile-image">
                    <img src={profile} alt="Profile" />
                </div>

                <div className="profile-details">
                    <div className="profile-name-section">
                        <span className="verified-badge">
                            <img src={cyberBadge} alt="Verified" className="cyber-icon" />
                            Phanom Verified
                        </span>
                        <h3>
                            Ranjani Singh <span className="username">@ranjanisingh</span>
                        </h3>
                        <p className="role">UI UX Designer | React Js</p>
                    </div>

                    <div className="profile-meta">
                        <p><FaMapMarkerAlt /> Mohali, Punjab, India</p>
                        <p><FaLanguage /> English, Hindi</p>
                        <p><FaGlobe /> <a href="https://www.phanomprofessionals.com/ranjanisingh">www.phanomprofessionals.com/ranjanisingh</a></p>
                    </div>
                </div>
            </div>

            {/* About Section */}
            <div className="profile-about">
                <h4>About me</h4>
                <p>
                    Creative and detail-oriented UI/UX designer passionate about crafting
                    user-friendly and visually stunning digital experiences. Proficient in
                    Figma, Adobe XD, and user research, I bring concepts to life through
                    thoughtful design and intuitive interfaces. I design with empathy and
                    purpose, ensuring every interaction is both meaningful and impactful.
                    From wireframes to prototypes, I combine creativity with strategy to
                    solve real user problems. Experienced in design systems, accessibility,
                    and collaborative workflows, I thrive in fast-paced environments and
                    love transforming complex ideas into clean, functional solutions.
                </p>
            </div>
        </>
    )
}

export default ProfileHeader