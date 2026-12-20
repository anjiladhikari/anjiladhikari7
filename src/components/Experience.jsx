import React from 'react';
import Section from './Section';
import Timeline from './Timeline';

const Experience = () => {
    const experiences = [
        {
            title: "AI & ML Engineer",
            company: "DataByte",
            location: "Remote, Melbourne",
            period: "Mar 2025 – Oct 2025",
            description: "Engineered hallucination detection pipelines reducing factual errors by 20%."
        },
        {
            title: "AI Developer",
            company: "Hypergen",
            location: "Hybrid (Geelong, Australia)",
            period: "Jun 2025 – Aug 2025",
            description: "Developed AI-powered Power Platform applications and Azure integrations."
        },
        {
            title: "Data Analyst",
            company: "slum2school",
            location: "Lagos, Nigeria (Remote)",
            period: "Mar 2023 – Present",
            description: "Analyzed educational data from 100+ schools using Google Data Studio."
        },
        {
            title: "Teaching Assistant",
            company: "Fusemachine",
            location: "Remote",
            period: "Jan 2023 – Sep 2023",
            description: "Oversaw curriculum, instruction, and recruitment for an international AI fellowship."
        },
        {
            title: "Machine Learning Engineer",
            company: "Fusemachine",
            location: "New York, USA (Remote)",
            period: "Mar 2022 – Sep 2023",
            description: "Built OCR systems and LLM pipelines."
        },
        {
            title: "Content Creator",
            company: "Code Thulo",
            location: "Remote",
            period: "Oct 2021 – Present",
            description: "Technical content creator with 100+ articles on AI/ML."
        }
        
    ];

    return (
        <Section id="experience" title="Professional Experience">
            {/* Page colour with soft edges: quiets the particles behind the text without showing a panel */}
            <div className="bg-dark/65 shadow-[0_0_1.25rem_1.25rem] shadow-dark/65">
                <Timeline items={experiences.map((exp) => ({ ...exp, organization: exp.company }))} />
            </div>
        </Section>
    );
};

export default Experience;
