import React from "react";
import { FiZap, FiAperture, FiLayers } from "react-icons/fi";

const brands = [
    { name: "science", icon: <FiAperture /> },
    { name: "Boltshift", icon: <FiZap /> },
    { name: "Biosynth", icon: <FiLayers /> },
];

const Marquee = ({className}) => {
    return (
        <div className={`brand-marquee ${className}`}>
            {<div className="brand-marquee-track">

                {[1, 2, 3, 4].map((group) => (
                    <div
                        className="brand-marquee-group"
                        key={group}
                        aria-hidden={group === 1}
                    >
                        {brands.map((brand) => (
                            <div className="brand-item" key={brand.name}>
                                <span className="brand-icon">
                                    {brand.icon}
                                </span>
                                <span>{brand.name}</span>
                            </div>
                        ))}
                    </div>
                ))}

            </div>}
        </div>
    );
};

export default Marquee;