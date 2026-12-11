import React from 'react'
import CommonSection from '../components/common/CommonSection/CommonSection'
import AboutText from '../components/common/AboutText/AboutText'

const About = () => {
    return (
        <CommonSection 
            video={"videos/about.mp4"}
            title={"Meet Amora"}
            text={"I’m Amora Soris, a photographer and videographer exploring the quiet power of light, movement, and emotion."}
            component={
                <AboutText 
                    paragraphs={[
                        "I believe that less tells more. Every frame is an invitation to slow down, to notice what’s real, and to connect with the beauty of the ordinary. Using natural light and minimal composition, I aim to create imagery that feels effortless yet deeply intentional.",
                        "I collaborate with artists, brands, and individuals who value authenticity and visual storytelling. From portraits to short films, I build stories that move softly but stay with you."
                    ]}
                />
            }
        />
    )
}

export default About