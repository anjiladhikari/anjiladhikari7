import React from 'react';
import { Code, Brain, Terminal, Server } from 'lucide-react';
import Reveal from './Reveal';
import Section from './Section';

const Skills = () => {
    const skillCategories = [
        {
            title: "Languages",
            icon: <Code size={22} />,
            skills: ["Python", "C", "C++", "JavaScript", "HTML/CSS", "R", "SQL"]
        },
        {
            title: "AI & ML",
            icon: <Brain size={22} />,
            skills: ["Machine Learning", "Deep Learning", "NLP", "Computer Vision", "LLMs", "Generative AI", "Agentic AI"]
        },
        {
            title: "Libraries & Frameworks",
            icon: <Terminal size={22} />,
            skills: ["ADK","PyTorch","Scikit-learn", "TensorFlow", "Keras", "Pandas", "NumPy", "NLTK", "OpenCV", "LangChain", "React.js"]
        },
        {
            title: "Tools & Platforms",
            icon: <Server size={22} />,
            skills: ["Antigravity", "Cursor","Jupyter", "Google Colab", "Git", "Docker", "Azure", "Google Cloud", "Hugging Face", "VS Code"]
        }
    ];

    return (
        <Section
            id="skills"
            title="Technical Skills"
            intro="A comprehensive toolkit of languages, frameworks, and technologies I use to bring ideas to life."
            className="bg-deep"
        >
            {skillCategories.map((category, row) => (
                <Reveal
                    key={category.title}
                    style={{ '--delay': `${row * 60}ms` }}
                    className="border-t border-line py-6 first:border-t-0 first:pt-0 last:pb-0 md:grid md:grid-cols-[10.5rem_1fr] md:gap-6 md:py-8"
                >
                    <h3 className="reveal flex items-center gap-2.5 text-xl leading-tight font-semibold md:items-start md:pt-1.5">
                        <span className="flex h-[1lh] shrink-0 items-center text-secondary">{category.icon}</span>
                        {category.title}
                    </h3>
                    <ul className="-m-1 mt-2.5 text-balance [--step:30ms] [--time:400ms] [--y:10px] md:-mt-1">
                        {category.skills.map((skill, index) => (
                            <li
                                key={skill}
                                style={{ '--i': index + 1 }}
                                className="reveal m-1 inline-block min-w-10 rounded-md bg-raised px-3 py-1.5 text-center leading-snug transition-colors duration-200 hover:bg-line"
                            >
                                {skill}
                            </li>
                        ))}
                    </ul>
                </Reveal>
            ))}
        </Section>
    );
};

export default Skills;
