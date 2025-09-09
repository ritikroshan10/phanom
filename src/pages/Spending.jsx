import { useState } from "react";
import { FaChevronDown } from "react-icons/fa";
import { FaSearch } from "react-icons/fa";
import "./Spending.css";

const data = [
  { date: "Mar 10, 2025", type: "Job Assigned", amount: "₹500", status: "Progress" },
  { date: "Feb 15, 2025", type: "Sell Services", amount: "₹450", status: "Completed" },
  { date: "Apr 01, 2025", type: "Job Assigned", amount: "₹820", status: "Pending" },
  { date: "Jan 05, 2025", type: "Sell Services", amount: "₹610", status: "In Review" },
  { date: "Mar 20, 2025", type: "Job Assigned", amount: "₹300", status: "Cancelled" },
  { date: "May 12, 2025", type: "Sell Services", amount: "₹900", status: "Completed" },
  { date: "Feb 18, 2025", type: "Job Assigned", amount: "₹688", status: "Progress" },
];

const statusColors = {
  Progress: "progress",
  Pending: "pending",
  "In Review": "in-review",
  Cancelled: "cancelled",
  Completed: "completed",
};

const Spending = () => {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("Sort By (Default)");
  const [sortOpen, setSortOpen] = useState(false);

  const toggleSort = () => setSortOpen(!sortOpen);
  const handleSortSelect = (option) => {
    setSortBy(option);
    setSortOpen(false);
  };

  const filteredData = data
    .filter((item) =>
      Object.values(item).some((value) =>
        value.toLowerCase().includes(search.toLowerCase())
      )
    )
    .sort((a, b) => {
      if (sortBy === "Date") {
        return new Date(b.date) - new Date(a.date);
      } else if (sortBy === "Type") {
        return a.type.localeCompare(b.type);
      } else if (sortBy === "Amount") {
        return (
          parseInt(b.amount.replace(/[₹,]/g, "")) -
          parseInt(a.amount.replace(/[₹,]/g, ""))
        );
      } else if (sortBy === "Status") {
        return a.status.localeCompare(b.status);
      }
      return 0;
    });

  return (
    <div className="spending-page">
      <h2 className="page-heading">Spending</h2>

      <div className="spending-card">
        <h3 className="card-title">Payment History</h3>

        <div className="controls">
          <div className="search-input-wrapper">
            <FaSearch className="search-icon" />
            <input
              type="text"
              placeholder="Search by keyword"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="search-input"
            />
          </div>

          <div className="sort-box">
            <div className="sort-selected" onClick={toggleSort}>
              {sortBy} <FaChevronDown className="icon" />
            </div>
            {sortOpen && (
              <div className="sort-options">
                {["Sort By (Default)", "Date", "Type", "Amount", "Status"].map((option) => (
                  <div
                    key={option}
                    className="sort-option"
                    onClick={() => handleSortSelect(option)}
                  >
                    {option}
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <table className="spending-table">
          <thead>
            <tr>
              <th>DATE</th>
              <th>TYPE</th>
              <th>AMOUNT</th>
              <th>STATUS</th>
            </tr>
          </thead>
          <tbody>
            {filteredData.length > 0 ? (
              filteredData.map((item, i) => (
                <tr key={i}>
                  <td>{item.date}</td>
                  <td>{item.type}</td>
                  <td>{item.amount}</td>
                  <td>
                    <span className={`status ${statusColors[item.status]}`}>
                      {item.status}
                    </span>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan="4" style={{ textAlign: "center" }}>No results found.</td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Spending;
