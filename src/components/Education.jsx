import React from 'react';
import { GraduationCap, Award, ExternalLink } from 'lucide-react';
import Reveal from './Reveal';
import Section from './Section';

const Education = () => {
    const education = [
        {
            degree: "Master of Applied Artificial Intelligence",
            institution: "Deakin University",
            location: "Waurn Ponds, Geelong, Victoria",
            year: "2024  - 2025"
        },
        {
            degree: "Bachelor Of Electrical Engineering",
            institution: "Pulchowk Campus, TU",
            location: "Nepal",
            year: "2016 - 2020"
        }
    ];

    const certifications = [
        {
            title: "Microsoft Certified: Azure AI Engineer Associate",
            link: "https://learn.microsoft.com/en-us/users/anjiladhikari-2042/credentials/a8c856fd5814734e?ref=https%3A%2F%2Fwww.linkedin.com%2F"
        },
        {
            title: "Microsoft Certified: Azure AI Fundamentals",
            link: "https://learn.microsoft.com/en-us/users/anjiladhikari-2042/credentials/43a751235d254ef8"
        },
        {
            title: "Bertelsmann Technology Scholarship 2021 for Machine Learning",
            link: null
        }
    ];

    return (
        <Section id="education" title="Education & Certifications" className="bg-deep">
            <Reveal as="h3" className="reveal flex items-center gap-2.5 text-xl leading-tight font-semibold">
                <GraduationCap size={24} className="shrink-0 text-secondary" />
                Academic Background
            </Reveal>
            <Reveal className="mt-4 grid gap-3 md:grid-cols-2 md:gap-4">
                {education.map((edu, index) => (
                    <div
                        key={edu.degree}
                        style={{ '--i': index }}
                        className="reveal rounded-lg bg-raised p-5 transition-colors duration-250 hover:bg-line/75 md:p-6"
                    >
                        <h4 className="text-[1.375rem] leading-tight font-semibold">{edu.degree}</h4>
                        <p className="mt-2 text-lg leading-snug text-secondary">{edu.institution}</p>
                        <p className="mt-0.5 text-base text-muted">{edu.location}</p>
                    </div>
                ))}
            </Reveal>

            <Reveal as="h3" className="reveal mt-10 flex items-center gap-2.5 text-xl leading-tight font-semibold md:mt-14">
                <Award size={24} className="shrink-0 text-secondary" />
                Certifications & Awards
            </Reveal>
            <Reveal as="ul" className="mt-3 divide-y divide-line border-y border-line">
                {certifications.map((cert, index) => (
                    <li key={cert.title} style={{ '--i': index }} className="reveal">
                        {cert.link ? (
                            <a
                                href={cert.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="group flex min-h-14 items-center justify-between gap-4 py-3 text-lg leading-snug transition-colors duration-200 hover:text-secondary"
                            >
                                {cert.title}
                                <ExternalLink size={20} className="shrink-0 text-secondary transition-transform duration-200 ease-settle motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                            </a>
                        ) : (
                            <span className="flex min-h-14 items-center py-3 text-lg leading-snug">{cert.title}</span>
                        )}
                    </li>
                ))}
            </Reveal>
        </Section>
    );
};

export default Education;
