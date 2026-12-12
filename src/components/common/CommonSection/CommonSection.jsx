import React from 'react'
import './CommonSection.css'
import Container from '../../layouts/Container'
import HomeFooter from '../../../pages/Hero/HomeFooter'

const CommonSection = ({ className, video, title, text, component, classWrapper = "" }) => {
    return (
        <Container className='p-0'>
            <section className={`common-section ${className || ''}`}>
                <div className='common-video'>
                    <video
                        className='common-video-element'
                        src={video}
                        muted
                        loop
                        autoPlay
                    />
                </div>

                <div className='common-content-wrapper'>
                    <div className={`common-content ${classWrapper}`}>
                        <div className='common-title '>
                            <h2 className='text-[39px] font-aerra-huge-light mb-0.8'>{title}</h2>
                            <p className='text-[17px] text-white/60 leading-7'>{text}</p>
                        </div>

                        <div className='contact-form-container'>
                            {component}
                        </div>
                    </div>
                </div>

                <div className='common-container'>

                    <HomeFooter className={"w-full"} />
                </div>
            </section>
        </Container>

    )
}

export default CommonSection