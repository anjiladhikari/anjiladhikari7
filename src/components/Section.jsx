import React from 'react';
import Reveal from './Reveal';

// Heading rail on the left (sticky on desktop), content on the right
const Section = ({ id, title, intro, aside, className = '', children }) => (
    <section id={id} className={`relative py-14 md:py-20 lg:py-24 ${className}`}>
        <div className="wrap lg:grid lg:grid-cols-12 lg:gap-12">
            <Reveal as="header" className="mb-8 md:mb-10 lg:sticky lg:top-28 lg:col-span-4 lg:mb-0 lg:self-start">
                <h2 className="title reveal">{title}</h2>
                {intro && <p className="reveal mt-4 max-w-xl text-lg leading-snug text-muted [--i:1]">{intro}</p>}
                {aside}
            </Reveal>
            <div className="lg:col-span-8">{children}</div>
        </div>
    </section>
);

export default Section;
