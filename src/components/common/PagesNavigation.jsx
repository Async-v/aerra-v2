
import React from "react";


const PagesNavigation = ({section, pages}) => {
    return (
        <div className="w-full text-white mt-8">
            <h3 className="mb-4 text-[15px] capitalize text-white">
                {section}
            </h3>

            <nav className="flex flex-col gap-[2px]">
                {pages.map((page) => (
                    <a
                        key={page.title}
                        href={page.href}
                        className="flex uppercase mt-[1.5px] p-4 items-center rounded-lg bg-black-mid px-4 text-xs font-medium text-white/80 "
                    >
                        {page.title}
                    </a>
                ))}
            </nav>
        </div>
    );
};

export default PagesNavigation;
