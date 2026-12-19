import React from 'react';
import { GraduationCap, Award, ExternalLink } from 'lucide-react';
import Section from './Section';

const Education = () => {
    const education = [
        {
            degree: "Master of Applied Artificial Intelligence",
            institution: "Deakin University",
            location: "Wurns Pond, Geelong, Victoria",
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
            <h3 className="flex items-center gap-2.5 text-xl leading-tight font-semibold">
                <GraduationCap size={24} className="shrink-0 text-secondary" />
                Academic Background
            </h3>
            <div className="mt-4 grid gap-3 md:grid-cols-2 md:gap-4">
                {education.map((edu) => (
                    <div key={edu.degree} className="rounded-lg bg-raised p-5 md:p-6">
                        <h4 className="text-[1.375rem] leading-tight font-semibold">{edu.degree}</h4>
                        <p className="mt-2 text-lg leading-snug text-secondary">{edu.institution}</p>
                        <p className="mt-0.5 text-base text-muted">{edu.location}</p>
                    </div>
                ))}
            </div>

            <h3 className="mt-10 flex items-center gap-2.5 text-xl leading-tight font-semibold md:mt-14">
                <Award size={24} className="shrink-0 text-secondary" />
                Certifications & Awards
            </h3>
            <ul className="mt-3 divide-y divide-line border-y border-line">
                {certifications.map((cert) => (
                    <li key={cert.title}>
                        {cert.link ? (
                            <a
                                href={cert.link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="flex min-h-14 items-center justify-between gap-4 py-3 text-lg leading-snug transition-colors duration-150 hover:text-secondary"
                            >
                                {cert.title}
                                <ExternalLink size={20} className="shrink-0 text-secondary" />
                            </a>
                        ) : (
                            <span className="flex min-h-14 items-center py-3 text-lg leading-snug">{cert.title}</span>
                        )}
                    </li>
                ))}
            </ul>
        </Section>
    );
};

export default Education;
