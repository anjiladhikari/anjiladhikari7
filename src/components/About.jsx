import React, { useEffect, useRef } from 'react';
import { useReducedMotionConfig } from 'framer-motion';
import Reveal from './Reveal';
import Section from './Section';
import useReveal from '../hooks/useReveal';
import coverImg from '../assets/cover anjil.jpg';

const About = () => {
    return (
        <Section
            id="about"
            title="About Me"
            intro="Highly driven and detail-oriented AI/ML engineer with experience in machine learning, natural language processing, computer vision, and Generative AI."
        >
            <div className="md:grid md:grid-cols-[1fr_12rem] md:gap-x-12 md:gap-y-10">
                <Reveal as="figure">
                    <img
                        src={coverImg}
                        alt="Anjil Adhikari"
                        width="4672"
                        height="5940"
                        loading="lazy"
                        decoding="async"
                        className="reveal aspect-5/4 h-auto w-full bg-raised object-cover object-[50%_62%] rounded-3xl sm:aspect-16/10 sm:rounded-[2.5rem] sm:object-[50%_46%] md:aspect-5/4 md:object-[50%_62%]"
                    />
                    <figcaption className="reveal flex items-baseline justify-between gap-4 pt-3 [--i:1]">
                        <p className="text-lg font-semibold">Anjil Adhikari</p>
                        <p className="text-muted">AI/ML Engineer</p>
                    </figcaption>
                </Reveal>

                <Reveal className="mt-8 md:col-span-2 md:mt-0">
                    <h3 className="reveal text-2xl leading-tight font-semibold">My Journey</h3>
                    <p className="reveal mt-3 max-w-[58ch] text-light/90 [--i:1]">
                        With a proven track record of developing scalable AI solutions, fine-tuning LLMs,
                        and building intelligent agents, I specialize in translating complex AI research
                        into production-ready applications. My experience spans across healthcare,
                        education, and enterprise domains.
                    </p>
                    <p className="reveal mt-4 max-w-[58ch] text-light/90 [--i:2]">
                        I hold a Master of Applied Artificial Intelligence from Deakin University and 
                        combine academic rigor with practical industry experience. 
                        I’m passionate about research, model optimization, 
                        prompt engineering, and delivering impactful AI solutions to real-world problems.
                    </p>
                </Reveal>

                <div className="mt-8 grid grid-cols-2 gap-5 md:col-start-2 md:row-start-1 md:mt-0 md:grid-cols-1 md:content-end md:gap-8">
                    <Stat value="5+" label="Years Experience" />
                    <Stat value="100+" label="Projects Completed" order={1} />
                </div>
            </div>
        </Section>
    );
};

const Stat = ({ value, label, order = 0 }) => {
    const [ref, isRevealed] = useReveal();
    const numberRef = useRef(null);
    const isStill = useReducedMotionConfig();

    // Counts up to the number inside the value, leaving anything around it ("+") in place
    useEffect(() => {
        if (!isRevealed || isStill) return;
        const node = numberRef.current;
        const target = parseInt(value.match(/\d+/)[0], 10);
        const start = performance.now();
        let frame;
        const tick = (now) => {
            const progress = Math.min((now - start) / 1100, 1);
            node.textContent = value.replace(/\d+/, Math.round(target * (1 - (1 - progress) ** 3)));
            if (progress < 1) frame = requestAnimationFrame(tick);
        };
        tick(start);
        return () => {
            cancelAnimationFrame(frame);
            node.textContent = value;
        };
    }, [isRevealed, isStill, value]);

    return (
        <div
            ref={ref}
            style={{ '--i': order }}
            className={`reveal border-t-2 border-primary pt-3 transition-colors duration-200 hover:border-secondary ${isRevealed ? 'is-in' : ''}`}
        >
            <h4 ref={numberRef} className="text-5xl leading-none font-bold [font-stretch:80%]">{value}</h4>
            <p className="mt-1.5 leading-snug text-muted">{label}</p>
        </div>
    );
};

export default About;
