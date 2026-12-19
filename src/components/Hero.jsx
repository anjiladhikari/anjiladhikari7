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
        fullScreen: { enable: false },
        background: {
            color: {
                value: "transparent",
            },
        },
        fpsLimit: 60,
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
                value: ["#c13b42", "#e4605f"],
            },
            links: {
                color: "#b74044",
                distance: 150,
                enable: true,
                opacity: 0.35,
                width: 1,
            },
            move: {
                direction: "none",
                enable: !reduceMotion,
                outModes: {
                    default: "bounce",
                },
                random: false,
                speed: 1,
                straight: false,
            },
            number: {
                density: {
                    enable: true,
                    area: 800,
                },
                value: 60,
            },
            opacity: {
                value: 0.5,
            },
            rotate: {
                value: 45,
            },
            shape: {
                type: "square",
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

            <div className="wrap relative z-10 pt-6 pb-9 md:flex md:min-h-[34rem] md:flex-row-reverse md:items-center md:justify-between md:gap-10 md:py-16 lg:min-h-[40rem] lg:gap-16">
                <div className="size-40 shrink-0 rounded-full bg-gradient-to-r from-primary to-secondary p-1 md:size-60 lg:size-80">
                    <img
                        src={profileImg}
                        alt="Anjil Adhikari"
                        width="288"
                        height="288"
                        className="size-full rounded-full object-cover"
                    />
                </div>

                <div className="mt-5 md:mt-0">
                    <h1 className="text-[clamp(3.5rem,20.2vw,5.5rem)] leading-[0.95] font-bold tracking-[-0.015em] whitespace-nowrap [font-stretch:78%] md:text-[clamp(4.5rem,11vw,10rem)]">
                        Anjil Adhikari
                    </h1>

                    <h2 className="mt-2 text-[1.4rem] leading-tight font-medium text-secondary md:text-[1.75rem]">
                        AI/ML Engineer & Data Scientist
                    </h2>

                    <p className="mt-4 max-w-xl text-lg leading-normal text-muted md:mt-5 md:text-xl md:leading-normal">
                        Highly driven AI/ML engineer with experience in machine learning, NLP,
                        computer vision, and Generative AI. Passionate about building scalable AI 
                        solutions and intelligent agents.
                    </p>

                    <div className="mt-6 grid grid-cols-2 gap-3 sm:flex md:mt-8">
                        <Link
                            href="#/"
                            to="experience"
                            smooth={!reduceMotion}
                            duration={500}
                            offset={-64}
                            className="btn btn-primary max-sm:px-2"
                        >
                            View My Work
                        </Link>
                        <a href="/cv.pdf" download className="btn btn-quiet max-sm:px-2">
                            Download CV
                        </a>
                    </div>

                    <div className="mt-4 -ml-3 flex gap-2">
                        <SocialLink href="https://github.com/anjiladhikari" label="GitHub" icon={<Github />} />
                        <SocialLink href="https://www.linkedin.com/in/anjil7/" label="LinkedIn" icon={<Linkedin />} />
                        <SocialLink href="https://twitter.com/anjiladhikari07" label="Twitter" icon={<Twitter />} />
                        <SocialLink href="mailto:anjil.adk@gmail.com" label="Email" icon={<Mail />} />
                    </div>
                </div>
            </div>
        </section>
    );
};

const SocialLink = ({ href, label, icon }) => (
    <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={label}
        className="flex size-12 items-center justify-center rounded-lg text-light transition-colors duration-150 hover:bg-raised hover:text-secondary"
    >
        {icon}
    </a>
);

export default Hero;
