import React, { useEffect } from 'react';
import { Code, Database, Brain, Palette, ExternalLink } from 'lucide-react';

const ResourceSection = ({ category }) => {
    const Icon = category.icon;

    return (
        <section className="border-t border-line py-9 md:py-12 lg:grid lg:grid-cols-12 lg:gap-12">
            <h2 className="flex items-start gap-3 text-[1.625rem] leading-tight font-semibold lg:col-span-4 lg:pt-3">
                <Icon size={26} className="mt-0.5 shrink-0 text-secondary" />
                {category.title}
            </h2>

            <div className="mt-3 divide-y divide-line lg:col-span-8 lg:mt-0">
                {category.resources.map((resource) => (
                    <a
                        key={resource.name}
                        href={resource.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group flex items-center justify-between gap-4 py-4"
                    >
                        <div className="md:grid md:flex-1 md:grid-cols-[14rem_1fr] md:items-baseline md:gap-6">
                            <h3 className="text-xl leading-snug font-semibold transition-colors duration-150 group-hover:text-secondary">{resource.name}</h3>
                            <p className="leading-snug text-muted">{resource.description}</p>
                        </div>
                        <ExternalLink size={20} className="shrink-0 text-secondary" />
                    </a>
                ))}
            </div>
        </section>
    );
};

const Resources = () => {
    // Arriving from part-way down the homepage should still open at the top
    useEffect(() => {
        window.scrollTo(0, 0);
    }, []);

    const resourceCategories = [
        {
            title: "Python Development",
            icon: Code,
            resources: [
                { name: "Official Python Docs", description: "The definitive documentation for Python.", link: "https://docs.python.org/3/" },
                { name: "Real Python", description: "High-quality Python tutorials and articles.", link: "https://realpython.com/" },
                { name: "Full Stack Python", description: "Resources for building web apps with Python.", link: "https://www.fullstackpython.com/" }
            ]
        },
        {
            title: "JavaScript & Frontend",
            icon: Code,
            resources: [
                { name: "MDN Web Docs", description: "Resources for developers, by developers.", link: "https://developer.mozilla.org/" },
                { name: "React Documentation", description: "Learn React from the best source.", link: "https://react.dev/" },
                { name: "JavaScript.info", description: "The Modern JavaScript Tutorial.", link: "https://javascript.info/" }
            ]
        },
        {
            title: "Artificial Intelligence",
            icon: Brain,
            resources: [
                { name: "Hugging Face", description: " The AI community building the future.", link: "https://huggingface.co/" },
                { name: "OpenAI Platform", description: "Explore the latest in generative AI.", link: "https://platform.openai.com/" },
                { name: "PyTorch", description: "An open source machine learning framework.", link: "https://pytorch.org/" }
            ]
        },
        {
            title: "CSS & Design",
            icon: Palette,
            resources: [
                { name: "Tailwind CSS", description: "Rapidly build modern websites.", link: "https://tailwindcss.com/" },
                { name: "CSS-Tricks", description: "Tips, tricks, and techniques on using CSS.", link: "https://css-tricks.com/" },
                { name: "Framer Motion", description: "Production-ready motion library for React.", link: "https://www.framer.com/motion/" }
            ]
        },
        {
            title: "Backend Engineering",
            icon: Database,
            resources: [
                { name: "FastAPI", description: "Modern, high-performance web framework for APIs.", link: "https://fastapi.tiangolo.com/" },
                { name: "PostgreSQL", description: "The world's most advanced open source database.", link: "https://www.postgresql.org/" },
                { name: "Docker", description: "Develop, ship, and run any application as a lightweight container.", link: "https://www.docker.com/" }
            ]
        }
    ];

    return (
        <main className="wrap min-h-screen pt-28 pb-8 md:pt-36 md:pb-12">
            <header className="mb-10 md:mb-16">
                <h1 className="title md:text-7xl">
                    Curated Resources
                </h1>
                <p className="mt-4 max-w-xl text-xl leading-snug text-muted">
                    A collection of tools, libraries, and learning materials that I use and recommend.
                </p>
            </header>

            {resourceCategories.map((category) => (
                <ResourceSection key={category.title} category={category} />
            ))}
        </main>
    );
};

export default Resources;
