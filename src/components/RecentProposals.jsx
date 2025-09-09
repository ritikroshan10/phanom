import './recentApplicants.css';
import { AiOutlineEye, AiOutlineDelete } from "react-icons/ai";
import { HiOutlineLocationMarker } from "react-icons/hi";

import user1 from '../assets/user-5.png';
import user2 from '../assets/user-6.png';
import user3 from '../assets/user-7.png';
import user4 from '../assets/user-8.png';


const RecentProposals = () => {
    const applicants = [
        { id: 1, name: 'Kelemen Krisztian', location: 'Mohali, Punjab, India', jobTitle: 'Figma mockup neede', date: 'Mar 12, 2024', status: 'On Hold', image: user1 },
        { id: 2, name: 'Kelemen Krisztian', location: 'Mohali, Punjab, India', jobTitle: 'I need you to design..', date: 'Mar 12, 2024', status: 'On Hold', image: user2 },
        { id: 3, name: 'Kelemen Krisztian', location: 'Mohali, Punjab, India', jobTitle: 'Website Design (Web.', date: 'Mar 12, 2024', status: 'On Hold', image: user3 },
        { id: 4, name: 'Kelemen Krisztian', location: 'Mohali, Punjab, India', jobTitle: 'UX/UI Designer | Web..', date: 'Mar 12, 2024', status: 'On Hold', image: user4 },
    ];

    return (
        <div className="recent-applicants recent-proposal">
            <h3>Recent Proposals</h3>
            <table>
                <thead>
                    <tr>
                        <th>Candidates</th>
                        <th>Project Title</th>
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

export default RecentProposals