import React, { useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Hero from '../components/Hero';
import About from '../components/About';
import Skills from '../components/Skills';
import Experience from '../components/Experience';
import Education from '../components/Education';
import Volunteer from '../components/Volunteer';
import Contact from '../components/Contact';

// Entrances play once per page load, so coming back from another route shows the page settled
let hasPlayed = false;

const Home = () => {
    const [isFirstVisit] = useState(() => !hasPlayed);

    useEffect(() => {
        hasPlayed = true;
    }, []);

    return (
        <MotionConfig reducedMotion={isFirstVisit ? 'user' : 'always'}>
            <main className={isFirstVisit ? 'entrance' : ''}>
                <Hero />
                <About />
                <Skills />
                <Experience />
                <Education />
                <Volunteer />
                <Contact />
            </main>
        </MotionConfig>
    );
};

export default Home;
