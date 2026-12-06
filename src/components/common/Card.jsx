import React from 'react'

const Card = ({ image, title, date, className = "" }) => {
    
    return (
        <div className={`card group relative w-full aspect-[2/2.65] overflow-hidden rounded-lg cursor-pointer ${className}`}>
            {/* Background Image */}
            <img
                src={image}
                alt={title}
                className="card-img"
            />

            {/* Glass Overlay */}
            <div className="glass-overlay">

                {/* Center Content */}
                <div className="flex flex-col items-center text-center text-white">

                    <h3 className="card-text-anim text-sm font-medium uppercase tracking-wide">
                        {title}
                    </h3>

                    <span className="card-text-anim-reverse text-xs text-white/60">
                        {date}
                    </span>
                </div>
            </div>
        </div>
    );
};

export default Card;
