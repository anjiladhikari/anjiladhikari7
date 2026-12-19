import React from 'react';
import useReveal from '../hooks/useReveal';

// Plays the entrance of every .reveal element inside it (or its own) as it scrolls into view
const Reveal = ({ as = 'div', className = '', ...props }) => {
    const Tag = as;
    const [ref, isRevealed] = useReveal();
    return <Tag ref={ref} className={`${className} ${isRevealed ? 'is-in' : ''}`} {...props} />;
};

export default Reveal;
