import React from 'react';
import { Code, Brain, Terminal, Server } from 'lucide-react';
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
            skills: ["ADK","Pytorch","Scikit-learn", "TensorFlow", "Keras", "Pandas", "Numpy", "NLTK", "OpenCV", "LangChain", "React.js"]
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
            {skillCategories.map((category) => (
                <div
                    key={category.title}
                    className="border-t border-line py-6 first:border-t-0 first:pt-0 last:pb-0 md:grid md:grid-cols-[11.5rem_1fr] md:gap-6 md:py-8"
                >
                    <h3 className="flex items-center gap-2.5 text-xl leading-tight font-semibold md:items-start md:pt-1.5">
                        <span className="shrink-0 text-secondary">{category.icon}</span>
                        {category.title}
                    </h3>
                    <ul className="mt-3.5 flex flex-wrap gap-2 md:mt-0">
                        {category.skills.map((skill) => (
                            <li key={skill} className="rounded-[5px] bg-raised px-3 py-1.5 leading-snug">
                                {skill}
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </Section>
    );
};

export default Skills;
