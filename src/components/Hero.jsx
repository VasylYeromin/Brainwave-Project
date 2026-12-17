
import Section from "./Section";
import curve from '../assets/hero/curve.png';
import Button from "./Button";
import background from '../assets/hero/hero-background.jpg';
import service3 from '../assets/services/service-3.png';
import {FaDiscord, FaFileImport, FaSteam, FaTelegram, FaUser} from "react-icons/fa";
import {GoFileSubmodule} from "react-icons/go";
import {click} from "@testing-library/user-event/dist/click";
import React, {useState} from "react";




const Hero = () => {



    return(
        <Section className='pt-[12rem] -mt-[5.25]' crossesOffset='lg:translate-y-[5.25rem]' id='hero'>
            <div className='container relative'>
                <div className='relative z-1 max-w-[62rem] mx-auto text-center mb-[4rem] md:mb-20 lg:mg:[6rem]'>
                    {/*<h1 className='text-4xl font-bold text-purple-900 mt-11 mb-5'>Brainwave</h1>*/}
                </div>
            </div>
        </Section>
    )
}

export default Hero;