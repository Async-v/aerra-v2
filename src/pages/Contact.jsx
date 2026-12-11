import React from 'react'
import CommonSection from '../components/common/CommonSection/CommonSection'
import ContactForm from '../components/common/ContactForm/ContactForm'

const Contact = () => {
    return (
        <>
          <CommonSection 
            video={"public/videos/contact.mp4"}
            title={"Get in Touch"}
            text={"I collaborate with brands, artists, and individuals to create refined, cinematic imagery. Reach out to discuss your next project or request a quote."}
            component={<ContactForm />}
          />  
        </>
    )
}

export default Contact