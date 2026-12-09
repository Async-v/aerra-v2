import React from 'react'
import OccupationCard from '../../components/common/OccupationCard';
import PagesNavigation from '../../components/common/PagesNavigation';
import CreatorCredit from '../../components/common/CreatorCredit';

const HomeFooter = ({className}) => {
    return (
        <section className={`section-info large-device ${className}`}>
            <div className='occupation'>
                <OccupationCard
                    image={"images/profile.avif"}
                    name={"Aera Soris"}
                    occupation={"Photographer"}
                />
            </div>
            <div className='navigations'>
                <PagesNavigation
                    section={"pages"}
                    pages={[
                        { title: "home", href: "/" },
                        { title: "about", href: "/about" },
                        { title: "contact", href: "/contact" },
                    ]}
                />
                <PagesNavigation
                    section={"CMS"}
                    pages={[
                        { title: "work", href: "/work" },
                        { title: "work single", href: "/work-single" },
                        { title: "work category", href: "/work-category" },
                    ]}
                />
                <PagesNavigation
                    section={"utility pages"}
                    pages={[
                        { title: "404", href: "/404" },
                        { title: "terms", href: "/terms" },
                        { title: "licensing", href: "/licensing" },
                    ]}
                />
            </div>
            <div className='large'>
                <CreatorCredit
                    tag={"Crafted by"}
                    image={"images/profile.avif"}
                    text={"Gola Templates"}
                />
            </div>
        </section>
    )
}

export default HomeFooter