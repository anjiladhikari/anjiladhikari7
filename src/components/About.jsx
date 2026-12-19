import React from 'react';
import Section from './Section';
import coverImg from '../assets/cover anjil.jpg';

const About = () => {
    return (
        <Section
            id="about"
            title="About Me"
            intro="Highly driven and detail-oriented AI/ML engineer with experience in machine learning, natural language processing, computer vision, and Generative AI."
        >
            <figure>
                <img
                    src={coverImg}
                    alt="Anjil Adhikari"
                    width="4672"
                    height="5940"
                    loading="lazy"
                    decoding="async"
                    className="aspect-5/4 h-auto w-full bg-raised object-cover object-[50%_62%] rounded-3xl sm:aspect-16/10 sm:rounded-[2.5rem] sm:object-[50%_46%]"
                />
                <figcaption className="flex items-baseline justify-between gap-4 pt-3">
                    <p className="text-lg font-semibold">Anjil Adhikari</p>
                    <p className="text-muted">AI/ML Engineer</p>
                </figcaption>
            </figure>

            <div className="mt-9 md:mt-12 md:grid md:grid-cols-[1fr_12rem] md:gap-12">
                <div>
                    <h3 className="text-2xl leading-tight font-semibold">My Journey</h3>
                    <p className="mt-3 max-w-[65ch] text-light/90">
                        With a proven track record of developing scalable AI solutions, fine-tuning LLMs,
                        and building intelligent agents, I specialize in translating complex AI research
                        into production-ready applications. My experience spans across healthcare,
                        education, and enterprise domains.
                    </p>
                    <p className="mt-4 max-w-[65ch] text-light/90">
                        I hold a Master of Applied Artificial Intelligence from Deakin University and 
                        combine academic rigor with practical industry experience. 
                        I’m passionate about research, model optimization, 
                        prompt engineering, and delivering impactful AI solutions to real-world problems.
                    </p>
                </div>

                <div className="mt-8 grid grid-cols-2 gap-5 md:mt-1 md:grid-cols-1 md:content-start md:gap-8">
                    <Stat value="5+" label="Years Experience" />
                    <Stat value="100+" label="Projects Completed" />
                </div>
            </div>
        </Section>
    );
};

const Stat = ({ value, label }) => (
    <div className="border-t-2 border-primary pt-3">
        <h4 className="text-5xl leading-none font-bold [font-stretch:80%]">{value}</h4>
        <p className="mt-1.5 leading-snug text-muted">{label}</p>
    </div>
);

export default About;
