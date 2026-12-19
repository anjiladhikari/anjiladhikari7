import { useRef } from 'react';
import { useInView } from 'framer-motion';

// Turns true once, when the element comes 48px onto the screen. The huge top margin counts anything
// already scrolled past as seen, so jumping down the page never leaves hidden content above.
const useReveal = () => {
    const ref = useRef(null);
    const isRevealed = useInView(ref, { once: true, margin: '100000px 0px -48px' });
    return [ref, isRevealed];
};

export default useReveal;
