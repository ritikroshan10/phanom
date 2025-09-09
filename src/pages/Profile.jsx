import ProfileHeader from "../components/ProfileHeader";
import ProfileReviews from "../components/ProfileReviews";
import "./Profile.css";

const Profile = () => {
    return (
        <div className="profile-container">
            <ProfileHeader />
            <ProfileReviews />
        </div>
    );
};

export default Profile;
