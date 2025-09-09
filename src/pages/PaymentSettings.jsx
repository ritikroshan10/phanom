import React, { useState } from "react";
import "./PaymentSettings.css";
import { FaUniversity, FaPaypal } from "react-icons/fa";

const PaymentSettings = () => {
    const [activeMethod, setActiveMethod] = useState("bank");

    return (
        <div className="payment-settings">
            <h2 className="payment-heading">Payment Settings</h2>

            <div className="payout-box">
                <h3 className="payout-title">Payout Settings</h3>

                <div className="payment-methods">
                    <div
                        className={`method-card-wrapper ${activeMethod === "bank" ? "active" : ""}`}
                        onClick={() => setActiveMethod("bank")}
                    >
                        <div className="method-card">
                            <FaUniversity className="method-icon" />
                            <span className="method-label">Bank Transfer</span>
                        </div>
                    </div>

                    <div
                        className={`method-card-wrapper ${activeMethod === "paypal" ? "active" : ""}`}
                        onClick={() => setActiveMethod("paypal")}
                    >
                        <div className="method-card">
                            <FaPaypal className="method-icon" />
                            <span className="method-label">Paypal</span>
                        </div>
                    </div>
                </div>

                <form className="payout-form">
                    <div className="payout-row">
                        <div className="payout-group">
                            <label>Bank Account<span>*</span></label>
                            <select>
                                <option>United States</option>
                                <option>India</option>
                            </select>
                        </div>
                        <div className="payout-group">
                            <label>Bank BIC/SWIFT<span>*</span></label>
                            <input type="text" placeholder="ABCDEFTHQXYZ" />
                        </div>
                    </div>

                    <div className="payout-row">
                        <div className="payout-group">
                            <label>Bank Address<span>*</span></label>
                            <input type="text" placeholder="123, Street, Bihar, India" />
                        </div>
                        <div className="payout-group">
                            <label>Bank City<span>*</span></label>
                            <input type="text" placeholder="Bihar" />
                        </div>
                    </div>

                    <div className="payout-row">
                        <div className="payout-group">
                            <label>Bank Province/State<span>*</span></label>
                            <select>
                                <option>California</option>
                                <option>Texas</option>
                            </select>
                        </div>
                        <div className="payout-group">
                            <label>Account Number<span>*</span></label>
                            <input type="text" placeholder="0000000000" />
                        </div>
                    </div>

                    <div className="payout-row">
                        <div className="payout-group half">
                            <label>Name of Account Holder (as shown on bank statement) <span>*</span></label>
                            <input type="text" placeholder="Alexander"  className="Alexander"/>
                        </div>
                    </div>

                    <div className="form-buttons">
                        <button type="button" className="btn-secondary">Add Payment</button>
                        <button type="submit" className="btn-primary">Add Payment & Active</button>
                    </div>
                </form>
            </div>
            {/* -------------------------------table--------------------------------- */}
            <div className="payment-history-box">
                <h3 className="payment-history-title">Payment History</h3>
                <table className="history-table">
                    <thead>
                        <tr>
                            <th>AMOUNT</th>
                            <th>PAYOUT METHOD</th>
                            <th>DATE</th>
                        </tr>
                    </thead>
                    <tbody>
                        <tr>
                            <td>₹688</td>
                            <td>Paypal</td>
                            <td>Mar 12, 2025</td>
                        </tr>
                        <tr>
                            <td>₹720</td>
                            <td>Paypal</td>
                            <td>Mar 12, 2025</td>
                        </tr>
                        <tr>
                            <td>₹720</td>
                            <td>Bank Transfer</td>
                            <td>Mar 12, 2025</td>
                        </tr>
                        <tr>
                            <td>₹900</td>
                            <td>Bank Transfer</td>
                            <td>Mar 12, 2025</td>
                        </tr>
                        <tr>
                            <td>₹900</td>
                            <td>Paypal</td>
                            <td>Mar 12, 2025</td>
                        </tr>
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default PaymentSettings;
