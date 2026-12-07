
import React from "react";

const CreatorCredit = ({tag, image, text}) => {
    return (
        <div className="flex items-center justify-center gap-2 text-[15px] mt-8 mb-12 uppercase tracking-wide text-white/50">
            <span>&copy; {tag}</span>

            <img
                src={image}
                alt="Creator"
                className="h-8 w-8 rounded-full object-cover"
            />

            <a
                href="#"
                className="font-medium text-white/80 underline underline-offset-2 transition-colors hover:text-white"
            >
                {text}
            </a>
        </div>
    );
};

export default CreatorCredit;
