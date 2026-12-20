import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { useInView, useReducedMotion } from 'framer-motion';
import { Eye } from 'lucide-react';
import { getVisitorCount } from '../services/visitorCount';

const VisitorCounter = () => {
    const ref = useRef(null);
    const numberRef = useRef(null);
    const isInView = useInView(ref, { once: true, margin: '0px 0px 40px' });
    const reduceMotion = useReducedMotion();
    const [views, setViews] = useState(null);
    const [isUnavailable, setIsUnavailable] = useState(false);

    useEffect(() => {
        getVisitorCount().then(setViews, () => setIsUnavailable(true));
    }, []);

    // Counts up once, like the About Me numbers. The final width is held so the icon stays still.
    useLayoutEffect(() => {
        if (views === null || !isInView || reduceMotion) return;
        const node = numberRef.current;
        const start = performance.now();
        let frame;
        const finish = () => {
            cancelAnimationFrame(frame);
            node.textContent = formatNumber(views);
            node.removeAttribute('style');
        };
        const tick = (now) => {
            const progress = Math.min(Math.max(now - start, 0) / 800, 1); // a frame can be stamped before start
            if (progress === 1) return finish();
            node.textContent = formatNumber(Math.round(views * (1 - (1 - progress) ** 3)));
            frame = requestAnimationFrame(tick);
        };
        node.style.cssText = `display: inline-block; width: ${node.getBoundingClientRect().width}px; text-align: right`;
        tick(start);
        return finish;
    }, [views, isInView, reduceMotion]);

    if (isUnavailable) return null;

    // One line tall even while loading, so nothing moves when the count arrives
    return (
        <div ref={ref} className="flex h-[1lh] items-center gap-2">
            {views !== null && (
                <>
                    <Eye size={18} />
                    <span><span ref={numberRef}>{formatNumber(views)}</span> Views</span>
                </>
            )}
        </div>
    );
};

const formatNumber = (number) => number.toLocaleString('en-AU');

export default VisitorCounter;
