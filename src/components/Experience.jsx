import React from 'react';
import Section from './Section';
import Timeline from './Timeline';

const Experience = () => {
    const experiences = [
        {
            title: "AI Developer",
            company: "Hypergen",
            location: "Hybrid (Geelong, Australia)",
            period: "Jun 2025 – Aug 2025",
            description: "Developed AI-powered Power Platform applications and Azure integrations."
        },
        {
            title: "AI & ML Engineer",
            company: "DataByte",
            location: "Remote, Melbourne",
            period: "March 2025 - Oct 2025",
            description: "Engineered hallucination detection pipelines reducing factual errors by 20%."
        },
        {
            title: "Data Analyst",
            company: "slum2school",
            location: "Lagos, Nigeria (Remote)",
            period: "March 2023 - Present",
            description: "Analyzed educational data from 100+ schools using Google Data Studio."
        },
        {
            title: "Teaching Assistant",
            company: "Fusemachine",
            location: "Remote",
            period: "Jan 2023 - Sep 2023",
            description: "Oversaw curriculum, instruction, and recruitment for an international AI fellowship"
        },
        {
            title: "Machine Learning Engineer",
            company: "Fusemachine",
            location: "New York, USA (Remote)",
            period: "March 2022 - Sep 2023",
            description: "Built OCR systems and LLM pipelines, leading a team of 6 engineers."
        },
        {
            title: "Content Creator",
            company: "Code Thulo",
            location: "Remote",
            period: "Oct 2021 - Present",
            description: "Technical content creator with 100+ articles on AI/ML."
        }
        
    ];

    return (
        <Section id="experience" title="Professional Experience">
            <Timeline items={experiences.map((exp) => ({ ...exp, organization: exp.company }))} />
        </Section>
    );
};

export default Experience;
