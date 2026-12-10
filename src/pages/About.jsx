import React from 'react'
import Container from '../components/layouts/Container'
import Marquee from '../components/common/Marquee'
import HomeFooter from './Hero/HomeFooter'

const About = () => {
    return (
        <Container className='p-0'>
            <section className='min-h-screen grid grid-cols-1 lg:grid-cols-[2.35fr_1fr] lg:gap-0.5'>
                <div className=' p-[6px] pb-[3px] lg:pb-[6px] lg:h-dvh'>
                    <video
                        className='h-full w-full object-cover rounded-[5px]'
                        src='videos/about.mp4'
                        muted
                        loop
                        autoPlay
                    />
                </div>

                <div className='h-fit lg:h-dvh p-[6px] py-[3px] lg:pr-2 lg:p-[6px_6px_6px_0px]'>
                    <div className='h-fit lg:h-full flex flex-col text-white bg-black-light rounded-[5px] py-6 px-8 lg:py-10  lg:px-12'>
                        <div className='mb-8 lg:mb-0'>
                            <h2 className='text-[39px] font-aerra-huge-light mb-0.8'>Meet Amora</h2>
                            <p className='text-[17px] text-white/60 leading-7'>I’m <p className='inline font-aerra-medium'>Amora Soris,</p> a photographer and videographer exploring the quiet power of light, movement, and emotion.</p>
                        </div>

                        <div className='flex flex-col gap-6 leading-6 mt-auto text-sm'>

                            <p className='text-white/60 pr-2 tracking-wider'>I believe that less tells more. Every frame is an invitation to slow down, to notice what’s real, and to connect with the beauty of the ordinary. Using natural light and minimal composition, I aim to create imagery that feels effortless yet deeply intentional.</p>

                            <p className='text-white/60 pr-2 tracking-wider'>I collaborate with artists, brands, and individuals who value authenticity and visual storytelling. From portraits to short films, I build stories that move softly but stay with you.</p>

                            <Marquee className={"pb-4"} />
                        </div>
                    </div>
                </div>

                <div className='lg:hidden p-[6px] pb-[6px] pt-0'>

                    <HomeFooter className={"w-full"} />
                </div>
            </section>
        </Container>
    )
}

export default About