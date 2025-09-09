import { FaStar, FaThumbsUp, FaThumbsDown } from "react-icons/fa";
import avatar1 from "../assets/avatar1.png";
import avatar2 from "../assets/avatar2.png";

const reviewsData = [
    {
        id: 1,
        name: "cmr_cmr",
        role: "Website Developer",
        avatar: avatar1,
        rating: 5,
        timeAgo: "6 days ago",
        feedback:
            "I put my feedback below and Fiverrs AI Generated Feedback. I wanted my feedback to stay so pasted their AI feedback. It's true. My feedback: He took a concept and far exceeded our expectations. He has produced the best product we've had so far, in a faster time line, with more functionality, better...",
        price: "₹4000 - ₹5000",
        duration: "6 days",
    },
    {
        id: 2,
        name: "cmr_cmr",
        role: "Website Developer",
        avatar: avatar2,
        rating: 5,
        timeAgo: "6 days ago",
        feedback:
            "I put my feedback below and Fiverrs AI Generated Feedback. I wanted my feedback to stay so pasted their AI feedback. It's true. My feedback: He took a concept and far exceeded our expectations. He has produced the best product we've had so far, in a faster time line, with more functionality, better...",
        price: "₹4000 - ₹5000",
        duration: "6 days",
    },
];

const ProfileReviews = () => {
    return (
        <div className="reviews-section">
            <h3>Reviews</h3>
            {reviewsData.map((review) => (
                <div key={review.id}>
                    <div className="review-card">
                        {/* Header */}
                        <div className="review-header">
                            <img src={review.avatar} alt={review.name} className="review-avatar" />
                            <div className="review-user-info">
                                <h4>{review.name}</h4>
                                <p>{review.role}</p>
                            </div>
                        </div>

                        {/* Rating */}
                        <div className="review-rating">
                            {[...Array(review.rating)].map((_, i) => (
                                <FaStar key={i} className="star" />
                            ))}
                            <span className="rating-number">{review.rating}</span>
                            <span className="dot">•</span>
                            <span className="time">{review.timeAgo}</span>
                        </div>

                        {/* Feedback */}
                        <p className="review-feedback">
                            {review.feedback} <span className="see-more">See more</span>
                        </p>

                        {/* Price & Duration */}
                        <div className="review-meta">
                            <div>
                                <div className="review-duration">{review.price}</div>
                                <p>Price</p>
                            </div>
                            <div>
                                <div className="review-duration">{review.duration}</div>
                                <p>Duration</p>
                            </div>
                        </div>
                    </div>

                    <div className="review-helpful">
                        <span>Helpful?</span>
                        <FaThumbsUp /> <span>Yes</span>
                        <FaThumbsDown /> <span>No</span>
                    </div>
                </div>
            ))}

            <button className="see-more-btn">See More Reviews</button>
        </div>
    );
};

export default ProfileReviews;
