
import React from "react";
import "./TermsSection.css";

const TermsSection = ({ number = "1", title, children }) => {
    return (
        <section className="terms-section">
            <h2 className="terms-section-heading">
                {number}. {title}
            </h2>

            <div className="terms-section-content">
                {children}
            </div>
        </section>
    );
};

export default TermsSection;
