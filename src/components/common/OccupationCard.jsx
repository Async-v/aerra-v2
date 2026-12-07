import React from "react";
import { BsTwitterX } from "react-icons/bs";
import { RxInstagramLogo } from "react-icons/rx";

import {
    FaPinterestP,
    FaXTwitter,
    FaInstagram,
    FaSquareXTwitter,
} from "react-icons/fa6";
import { FiFramer } from "react-icons/fi";

const OccupationCard = ({image, name, occupation}) => {
    return (
        <div className="flex w-full items-center justify-between gap-3 bg-black-mid p-1 rounded-lg text-white">
            {/* Profile */}
            <div className="flex min-w-0 items-center gap-2.5">
                <img
                    src={image}
                    alt={`${occupation} image`}
                    className="h-13 w-12 shrink-0 object-cover rounded-sm"
                />

                <div className="flex min-w-0 flex-col">
                    <h3 className="truncate text-xs uppercase tracking-wide">
                        {name}
                    </h3>
                    <p className="text-xs uppercase tracking-wider text-white/50">
                        {occupation}
                    </p>
                </div>
            </div>

            {/* Social icons */}
            <div className="flex shrink-0 items-center gap-2.5 text-white/50 pr-6">
                <a href="#" aria-label="Pinterest" className="transition hover:text-white">
                    <FiFramer size={15} />
                </a>

                <a href="#" aria-label="X" className="transition hover:text-white">
                    <BsTwitterX size={15} />
                </a>

                <a href="#" aria-label="Instagram" className="transition hover:text-white">
                    <RxInstagramLogo size={16} />
                </a>
            </div>
        </div>
    );
};

export default OccupationCard;
