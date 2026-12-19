import React from 'react';
import Section from './Section';
import Timeline from './Timeline';

const Volunteer = () => {
    const volunteers = [
        
         {
            title: "Peer Support Network Mentor SEBE",
            organization: "Deakin University",
            location: "Geelong, Victoria/Hybrid",
            period: "June 2025-Aug 2025",
            description: ""
        },
        {
            title: "Ambassador",
            organization: "Study Geelong",
            location: "Geelong, Victoria",
            period: "Mar 2024- May 2025",
            description: ""
        },
        {
            title: "Volunteer ",
            organization: "Acquaint",
            location: "Remote USA",
            period: "Apr 2023 - Present",
            description: ""
        },
        {
            title: "Volunteer",
            organization: "Robotics Association of Nepal",
            location: "Kathmandu, Nepal",
            period: "Feb 2022 - 2023",
            description: ""
        },
          {
            title: "Volunteer",
            organization: "IEEE Pulchowk Student Branch  ",
            location: "Lalitpur, Nepal",
            period: "Jan 2019 - Dec 2020",
            description: ""
        }
    ];

    return (
        <Section id="volunteer" title="Volunteer Work">
            <Timeline items={volunteers} />
        </Section>
    );
};

export default Volunteer;
