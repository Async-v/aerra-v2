import React from "react";
// import BrandMarquee from "./BrandMarquee";
import "./AboutText.css";

const AboutText = ({ paragraphs = [] }) => {
    return (
        <section className="about-text">
            <div className="about-text-content">
                {paragraphs.map((paragraph, index) => (
                    <p key={index}>{paragraph}</p>
                ))}
            </div>

            {/* <BrandMarquee /> */}
        </section>
    );
};

export default AboutText;
