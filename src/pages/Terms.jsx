import React from 'react'
import CommonSection from '../components/common/CommonSection/CommonSection'
import TermsSection from '../components/common/TermsSection/TermsSection'

const terms = [
    {
        id: 1,
        title: "Introduction",
        paragraph: "Welcome to the website of Amara Soris (“I”, “me”, or “my”). By accessing or using this website, you agree to the following terms and conditions. Please read them carefully before browsing or making an inquiry."
    },
    {
        id: 2,
        title: "Services",
        paragraph: "I offer professional photography and videography services, including but not limited to creative shoots, commercial projects, and visual content production. Each project is subject to a written agreement or booking confirmation that defines the specific terms, pricing, and usage rights."
    },
    {
        id: 3,
        title: "Copyright & Usage",
        paragraph: `
            All images, videos, and related materials on this website are the intellectual property of Amara Soris and are protected by copyright law.

You may not copy, reproduce, or distribute any content without prior written permission.

When you purchase or book a photoshoot, you receive a license to use the final images for the agreed purpose (e.g. personal, commercial, or editorial).

Raw or unedited files are not included unless otherwise stated.
        `
    },
    {
        id: 7,
        title: "Privacy",
        paragraph: "All personal information shared through this website or during booking is kept confidential and will never be shared with third parties without consent."
    },
    {
        id: 8,
        title: "Limitation of Liability",
        paragraph: "While every effort is made to ensure a smooth and professional experience, I am not liable for technical failures, unforeseen circumstances, or any indirect loss resulting from the use of my services or this website."
    },
    {
        id: 9,
        title: "Changes to Terms",
        paragraph: "These terms may be updated periodically. The latest version will always be available on this website."
    }
]

const Terms = () => {
    return (
        <CommonSection
            video={"videos/contact.mp4"}
            title={"Terms"}
            // classWrapper={"w-[55%]"}
            component={
                terms.map((term) => (
                    <TermsSection
                        number={term.id}
                        title={term.title}
                        children={
                            <p>{term.paragraph}</p>
                        }
                    />
                ))
            }
        />
    )
}

export default Terms