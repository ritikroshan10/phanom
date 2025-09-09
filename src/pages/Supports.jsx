import "./Supports.css";
import upload from '../assets/upload.svg';

const Supports = () => {
    return (
        <div className="supports">
            <h2 className="supports-heading">Supports</h2>

            <div className="support-box">
                <h3 className="support-box-title">Customer Support</h3>
                <p className="support-box-desc">
                    Deliver Seamless Assistance And Improve User Experience.
                </p>

                <form className="support-form">
                    <div className="form-row-support">
                        <div className="form-group-support half">
                            <label htmlFor="name">Name <span>*</span></label>
                            <input type="text" id="name" placeholder="Enter your name" />
                        </div>

                        <div className="form-group-support half">
                            <label htmlFor="subject">Subject <span>*</span></label>
                            <textarea id="subject" placeholder="Write Description..."></textarea>
                        </div>
                    </div>

                    <div className="form-row-support">
                        <div className="form-group-support">
                            <label>Upload Attachment <span className="supports-required">*</span></label>
                            <div className="supports-upload-wrapper">
                                <div className="supports-upload-input">
                                    <span>Upload File</span>
                                    <img src={upload} alt="Upload Icon" className="supports-upload-icon" />
                                    <input type="file" />
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="form-buttons">
                        <button type="button" className="cancel-btn">Cancel</button>
                        <button type="submit" className="send-btn">Send</button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default Supports;
