import React from 'react'
import Container from '../components/layouts/Container'
import Card from '../components/common/Card';
import OccupationCard from '../components/common/OccupationCard';
import PagesNavigation from '../components/common/PagesNavigation';
import CreatorCredit from '../components/common/CreatorCredit';

const cards = [
    { id: 1, image: "public/images/card-imgs/img-1.webp", title: "volley", date: "07/2026" },
    { id: 2, image: "public/images/card-imgs/img-2.webp", title: "citrus", date: "03/2026" },
    { id: 3, image: "public/images/card-imgs/img-3.webp", title: "drift", date: "11/2026" },
    { id: 4, image: "public/images/card-imgs/img-4.webp", title: "mojito", date: "05/2026" },
    { id: 5, image: "public/images/card-imgs/img-5.webp", title: "retreat", date: "09/2026" },
    { id: 6, image: "public/images/card-imgs/img-6.webp", title: "latte", date: "02/2026" },
    { id: 7, image: "public/images/card-imgs/img-7.webp", title: "echo", date: "08/2026" },
    { id: 8, image: "public/images/card-imgs/img-8.webp", title: "cobalt", date: "04/2026" },
    { id: 9, image: "public/images/card-imgs/img-9.webp", title: "perch", date: "12/2026" },
    { id: 10, image: "public/images/card-imgs/img-10.webp", title: "bloom", date: "06/2026" },
    { id: 11, image: "public/images/card-imgs/img-11.webp", title: "slices", date: "01/2026" },
    { id: 12, image: "public/images/card-imgs/img-12.webp", title: "kitchen", date: "10/2026" },
    { id: 13, image: "public/images/card-imgs/img-13.webp", title: "iris", date: "03/2026" },
    { id: 14, image: "public/images/card-imgs/img-14.webp", title: "drizzle", date: "07/2026" },
    { id: 15, image: "public/images/card-imgs/img-15.webp", title: "hover", date: "11/2026" },
    { id: 16, image: "public/images/card-imgs/img-16.webp", title: "crimson", date: "05/2026" },
    { id: 17, image: "public/images/card-imgs/img-17.webp", title: "velocity", date: "09/2026" },
    { id: 18, image: "public/images/card-imgs/img-18.webp", title: "flamingo", date: "02/2026" },
    { id: 19, image: "public/images/card-imgs/img-19.webp", title: "reach", date: "08/2026" },
    { id: 20, image: "public/images/card-imgs/img-20.webp", title: "physique", date: "04/2026" },
    { id: 21, image: "public/images/card-imgs/img-21.webp", title: "flux", date: "12/2026" },
    { id: 22, image: "public/images/card-imgs/img-22.webp", title: "neon", date: "06/2026" },
    { id: 23, image: "public/images/card-imgs/img-23.webp", title: "structure", date: "01/2026" },
    { id: 24, image: "public/images/card-imgs/img-24.webp", title: "solace", date: "10/2026" },
    { id: 25, image: "public/images/card-imgs/img-25.webp", title: "sprout", date: "03/2026" },
    { id: 26, image: "public/images/card-imgs/img-26.webp", title: "drop", date: "07/2026" },
    { id: 27, image: "public/images/card-imgs/img-27.webp", title: "metropolis", date: "11/2026" },
    { id: 28, image: "public/images/card-imgs/img-28.webp", title: "duet", date: "05/2026" },
    { id: 29, image: "public/images/card-imgs/img-29.webp", title: "corridor", date: "09/2026" },
    { id: 30, image: "public/images/card-imgs/img-30.webp", title: "focus", date: "02/2026" },
    { id: 31, image: "public/images/card-imgs/img-31.webp", title: "transit", date: "08/2026" },
    { id: 32, image: "public/images/card-imgs/img-32.webp", title: "audio", date: "04/2026" },
    { id: 33, image: "public/images/card-imgs/img-33.webp", title: "reflect", date: "12/2026" },
    { id: 34, image: "public/images/card-imgs/img-34.webp", title: "optic", date: "06/2026" },
    { id: 35, image: "public/images/card-imgs/img-35.webp", title: "grace", date: "01/2026" },
];

const Home = () => {


    return (
        <>
            <Container>
                <section className="grid-layout grid-md-container">
                    {cards.map((card, index) => (
                        <div key={card.id} className="card-item" style={{ animationDelay: `${index * 15}ms` }}>
                            <Card
                                className={"card-item"}
                                key={card.id}
                                image={card.image}
                                title={card.title}
                                date={card.date}
                            />
                        </div>
                    ))}
                </section>
                <section className="section-info large-device lg:hidden">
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
            </Container>
        </>
    )
}

export default Home