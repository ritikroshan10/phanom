import hugeicons from '../assets/hugeicons_job-search.svg';
import cloud from '../assets/carbon_ibm-cloud-projects.svg';
import carbon_application from '../assets/carbon_application.svg';
import review from '../assets/carbon_review.svg';
import bellIcon from '../assets/bell.svg';
import dateIcon from '../assets/calender.svg';
import { FaChevronDown } from "react-icons/fa";
import '../pages/dashboard.css';

import {
  Chart as ChartJS,
  LineElement,
  CategoryScale,
  LinearScale,
  PointElement,
  Tooltip,
  Filler,
  Legend,
} from "chart.js";
import { Line } from "react-chartjs-2";

ChartJS.register(LineElement, CategoryScale, LinearScale, PointElement, Tooltip, Filler, Legend);

function DashboardMain() {
  const notifications = [
    { id: 1, name: 'John Smith', action: 'Applied For A Job UX/UI Design', time: '25 Mins Ago' },
    { id: 2, name: 'John Hawkins', action: 'Applied For A Job Project Manager', time: '25 Mins Ago' },
    { id: 3, name: 'John Hawkins', action: 'Applied For A Job Project Manager', time: '25 Mins Ago' },
    { id: 4, name: 'John Hawkins', action: 'Applied For A Job Project Manager', time: '25 Mins Ago' },
  ];

  // Graph Data
  const data = {
    labels: ["Mar '12", "Apr '12", "May '12", "Jun '12", "Jul '12", "Aug '12", "Sep '12", "Oct '12", "Nov '12", "Dec '12", "Jan '13", "Feb '13"],
    datasets: [
      {
        label: "Overview",
        data: [32, 34, 33, 30, 31, 33, 34, 35, 36, 38, 39, 39.5],
        borderColor: "#3b82f6",
        backgroundColor: (context) => {
          const ctx = context.chart.ctx;
          const gradient = ctx.createLinearGradient(0, 0, 0, 300);
          gradient.addColorStop(0, "rgba(59, 130, 246, 0.4)");
          gradient.addColorStop(1, "rgba(59, 130, 246, 0)");
          return gradient;
        },
        tension: 0.4,
        fill: true,
        pointRadius: 0,
        borderWidth: 2,
      },
    ],
  };

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { display: false },
      tooltip: { enabled: true },
    },
    scales: {
      x: {
        grid: { display: false },
        ticks: { color: "#6b7280", font: { size: 12 } }, // gray labels
      },
      y: {
        min: 29,
        max: 40,
        grid: { color: "#e5e7eb" },
        ticks: { color: "#6b7280", font: { size: 12 } },
      },
    },
  };

  return (
    <div>
      <h2>Dashboard</h2>

      {/* Stat cards */}
      <div className="stats">
        <div className="card">
          <div className="card-text">
            <h4>spend till date</h4>
            <p>₹80</p>
          </div>
          <div className="icon-container">
            <img src={hugeicons} alt="Product" className="svg-icon" />
          </div>
        </div>

        <div className="card">
          <div className="card-text">
            <h4>Ongoings projects</h4>
            <p>92</p>
          </div>
          <div className="icon-container">
            <img src={cloud} alt="Blog" className="svg-icon" />
          </div>
        </div>

        <div className="card">
          <div className="card-text">
            <h4>Ratings</h4>
            <p>4</p>
          </div>
          <div className="icon-container">
            <img src={carbon_application} alt="Career" className="svg-icon" />
          </div>
        </div>

        <div className="card">
          <div className="card-text">
            <h4>Order Success</h4>
            <p>80</p>
          </div>
          <div className="icon-container">
            <img src={review} alt="Distributor" className="svg-icon" />
          </div>
        </div>
      </div>

      {/* Graph + Notifications */}
      <div className="dashboard-bottom">
        {/* Left Graph */}
        <div className="graph-section">
          <div className="graph-header">
            <div className="overview-title">
              <h4>Overview</h4>
              <FaChevronDown className="dropdown-icon" />
            </div>
            <div className="date-section">
              <img src={dateIcon} alt="date" className="date-icon" />
              <span className="date">27-07-2025</span>
            </div>
          </div>

          {/* Chart.js Graph */}
          <div style={{ width: "100%", height: "320px" }}>
            <Line data={data} options={options} />
          </div>
        </div>

        {/* Right Notifications */}
        <div className="notifications-section">
          <h4>Notifications</h4>
          <ul>
            {notifications.map(note => (
              <li key={note.id}>
                <div className="notif-icon">
                  <img src={bellIcon} alt="notif" />
                </div>
                <div className="notif-text">
                  <strong>{note.name}</strong> <span>{note.action}</span>
                  <p>{note.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

export default DashboardMain;
