import './recentApplicants.css';
import { AiOutlineEye, AiOutlineDelete } from "react-icons/ai";
import { HiOutlineLocationMarker } from "react-icons/hi";

import user1 from '../assets/user-1.png';
import user2 from '../assets/user-2.png';
import user3 from '../assets/user-3.png';
import user4 from '../assets/user-4.png';

function RecentApplicants() {
    const applicants = [
        { id: 1, name: 'Kelemen Krisztian', location: 'Mohali, Punjab, India', jobTitle: 'Senior UI/UX Designer', date: 'Mar 12, 2024', status: 'On Hold', image: user1 },
        { id: 2, name: 'Kelemen Krisztian', location: 'Mohali, Punjab, India', jobTitle: 'Senior UI/UX Designer', date: 'Mar 12, 2024', status: 'On Hold', image: user2 },
        { id: 3, name: 'Kelemen Krisztian', location: 'Mohali, Punjab, India', jobTitle: 'Senior UI/UX Designer', date: 'Mar 12, 2024', status: 'On Hold', image: user3 },
        { id: 4, name: 'Kelemen Krisztian', location: 'Mohali, Punjab, India', jobTitle: 'Senior UI/UX Designer', date: 'Mar 12, 2024', status: 'On Hold', image: user4 },
    ];

    return (
        <div className="recent-applicants">
            <h3>Recent Applicants</h3>
            <table>
                <thead>
                    <tr>
                        <th>Candidates</th>
                        <th>Job Title</th>
                        <th>Date Applied</th>
                        <th>Status</th>
                        <th>Action</th>
                    </tr>
                </thead>
                <tbody>
                    {applicants.map(app => (
                        <tr key={app.id}>
                            <td>
                                <div className="candidate-info">
                                    <img src={app.image} alt={app.name} />
                                    <div>
                                        <p className="candidate-name">{app.name}</p>
                                        <p className="candidate-location">
                                            <HiOutlineLocationMarker className="loc-icon" />
                                            {app.location}
                                        </p>
                                    </div>
                                </div>
                            </td>
                            <td>{app.jobTitle}</td>
                            <td>{app.date}</td>
                            <td>
                                <span className="status">{app.status}</span>
                            </td>
                            <td className="action-icons">
                                <AiOutlineEye className="icon view" />
                                <AiOutlineDelete className="icon delete" />
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export default RecentApplicants;
