import React, { Suspense, lazy, useCallback, useMemo } from 'react';
import { useReducedMotion } from 'framer-motion';
import { Github, Linkedin, Mail, Twitter } from 'lucide-react';
import { Link } from 'react-scroll';
import profileImg from '../assets/anjil.jpg';

// Decorative, so it loads after the content
const Particles = lazy(() => import('react-tsparticles'));

const Hero = () => {
    const reduceMotion = useReducedMotion();

    const particlesInit = useCallback(async engine => {
        const { loadSlim } = await import('tsparticles-slim');
        await loadSlim(engine);
    }, []);

    const particlesOptions = useMemo(() => ({
        background: {
            color: {
                value: "transparent",
            },
        },
        fpsLimit: 120,
        interactivity: {
            events: {
                onClick: {
                    enable: true,
                    mode: "push",
                },
                onHover: {
                    enable: true,
                    mode: "repulse",
                },
                resize: true,
            },
            modes: {
                push: {
                    quantity: 4,
                },
                repulse: {
                    distance: 200,
                    duration: 0.4,
                },
            },
        },
        particles: {
            color: {
                value: ["#dc3e45", "#f76565"],
            },
            links: {
                color: "#d54046",
                distance: 150,
                enable: true,
                opacity: 0.4,
                width: 1,
            },
            move: {
                direction: "none",
                enable: !reduceMotion,
                outModes: {
                    default: "bounce",
                },
                random: false,
                speed: 2.5,
                straight: false,
            },
            number: {
                density: {
                    enable: true,
                    area: 800,
                },
                value: 100,
            },
            opacity: {
                value: 0.5,
            },
            shape: {
                type: "circle",
            },
            size: {
                value: { min: 1, max: 4 },
            },
        },
        detectRetina: true,
    }), [reduceMotion]);

    return (
        <section id="home" className="relative overflow-hidden pt-16">
            <Suspense fallback={null}>
                <Particles
                    id="tsparticles"
                    init={particlesInit}
                    options={particlesOptions}
                    className="absolute inset-0 z-0"
                />
            </Suspense>

            <div className="wrap is-in relative z-10 pt-6 pb-9 md:flex md:min-h-[34rem] md:flex-row-reverse md:items-center md:justify-between md:gap-10 md:py-16 lg:min-h-[40rem] lg:gap-16">
                <div className="reveal size-40 shrink-0 rounded-full bg-gradient-to-r from-primary to-secondary p-1 [--i:2] [--s:0.96] [--time:600ms] [--y:0px] md:size-60 lg:size-80">
                    <div className="portrait size-full overflow-hidden rounded-full">
                        <img
                            src={profileImg}
                            alt="Anjil Adhikari"
                            width="288"
                            height="288"
                            className="size-full object-cover mix-blend-darken"
                        />
                    </div>
                </div>

                <div className="mt-5 md:mt-0">
                    <h1 className="reveal text-[clamp(3.5rem,20.2vw,5.5rem)] leading-[0.95] font-bold tracking-[-0.015em] whitespace-nowrap [font-stretch:78%] md:text-[clamp(4.5rem,11vw,10rem)]">
                        Anjil Adhikari
                    </h1>

                    <h2 className="reveal mt-2 text-[1.4rem] leading-tight font-medium text-secondary [--i:1] md:text-[1.75rem]">
                        AI/ML Engineer & Data Scientist
                    </h2>

                    <p className="reveal mt-4 max-w-xl text-lg leading-normal text-muted [--i:2] md:mt-5 md:text-xl md:leading-normal">
                        Highly driven AI/ML engineer with experience in machine learning, NLP,
                        computer vision, and Generative AI. Passionate about building scalable AI 
                        solutions and intelligent agents.
                    </p>

                    <div className="reveal mt-6 grid grid-cols-[minmax(max-content,1fr)_1fr] gap-3 [--i:3] sm:flex md:mt-8">
                        <Link
                            href="#/"
                            to="experience"
                            smooth={!reduceMotion}
                            duration={500}
                            offset={-64}
                            className="btn btn-primary max-sm:px-2"
                        >
                            View Experience
                        </Link>
                        <a href="/cv.pdf" download className="btn btn-quiet max-sm:px-2">
                            Download CV
                        </a>
                    </div>

                    <div className="mt-4 -ml-3 flex gap-2">
                        <SocialLink href="https://github.com/anjiladhikari" label="GitHub" icon={<Github />} order={4} />
                        <SocialLink href="https://www.linkedin.com/in/anjil7/" label="LinkedIn" icon={<Linkedin />} order={5} />
                        <SocialLink href="https://twitter.com/anjiladhikari07" label="Twitter" icon={<Twitter />} order={6} />
                        <SocialLink href="mailto:anjil.adk@gmail.com" label="Email" icon={<Mail />} order={7} />
                    </div>
                </div>
            </div>
        </section>
    );
};

const SocialLink = ({ href, label, icon, order }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        style={{ '--i': order }}
        className="reveal group flex size-12 items-center justify-center rounded-lg text-light transition-colors duration-200 hover:bg-raised hover:text-secondary"
    >
        <span className="transition-transform duration-200 ease-settle motion-safe:group-hover:-translate-y-0.5">{icon}</span>
    </a>
);

export default Hero;
