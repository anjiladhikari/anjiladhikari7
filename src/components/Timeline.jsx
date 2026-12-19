import React, { useEffect, useRef, useState } from 'react';
import { useMotionValue, useMotionValueEvent, useReducedMotionConfig, useSpring } from 'framer-motion';
import { Calendar, MapPin } from 'lucide-react';

// The line draws down to a point 85% of the way down the screen, and entries appear as it reaches them
const Timeline = ({ items }) => {
    const listRef = useRef(null);

    // Both in px from the top of the list: the furthest point scrolled to, and the line easing after it
    const reached = useMotionValue(0);
    const lineEnd = useSpring(reached, { stiffness: 140, damping: 26 });

    useEffect(() => {
        const follow = () => {
            const { top, height } = listRef.current.getBoundingClientRect();
            const y = Math.min(window.innerHeight * 0.85 - top, height);
            if (y > reached.get()) reached.set(y); // never undraws when scrolling back up
            if (y === height) stop();
        };
        const stop = () => {
            window.removeEventListener('scroll', follow);
            window.removeEventListener('resize', follow);
        };
        window.addEventListener('scroll', follow, { passive: true });
        window.addEventListener('resize', follow);
        follow();
        return stop;
    }, [reached]);

    return (
        <ol ref={listRef} className="relative lg:pt-2">
            {items.map((item) => (
                <TimelineItem key={item.title + item.organization} lineEnd={lineEnd} {...item} />
            ))}
        </ol>
    );
};

// A filled marker means the role is ongoing; a hollow one means it has ended
const TimelineItem = ({ lineEnd, title, organization, location, period, description }) => {
    const isStill = useReducedMotionConfig();
    const itemRef = useRef(null);
    const lineRef = useRef(null);
    const [stage, setStage] = useState(isStill ? 'passed' : 'ahead');

    useMotionValueEvent(lineEnd, 'change', (y) => {
        if (isStill) return;
        const { offsetTop, offsetHeight } = itemRef.current;
        const progress = (y - offsetTop) / offsetHeight;
        if (progress < 0) return;
        lineRef.current.style.transform = progress < 1 ? `scaleY(${progress})` : 'none';
        setStage(progress < 1 ? 'reached' : 'passed');
    });

    return (
        <li ref={itemRef} className={`group relative pb-8 pl-8 last:pb-0 md:pb-10 md:pl-10 ${stage === 'ahead' ? '' : 'is-in'}`}>
            <span
                ref={lineRef}
                className={`timeline-line absolute top-3 bottom-[-0.75rem] left-[5px] w-px origin-top transition-colors duration-500 group-last:hidden ${
                    stage === 'passed' ? 'bg-line' : 'bg-secondary'
                }`}
            />
            <span
                className={`reveal absolute top-[7px] left-0 size-[11px] rotate-45 border-2 [--s:0.4] [--time:300ms] [--y:0px] ${
                    period.includes('Present') ? 'border-secondary bg-secondary' : 'border-edge bg-dark'
                }`}
            />
            <div className="reveal [--i:1] [--x:-12px] [--y:0px] md:grid md:grid-cols-[1fr_14rem] md:gap-8">
                <div>
                    <h3 className="text-[1.375rem] leading-tight font-semibold">{title}</h3>
                    <h4 className="mt-0.5 text-lg leading-snug text-secondary">{organization}</h4>
                </div>
                <div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-base leading-snug text-muted md:mt-1 md:flex-col">
                    <span className="flex items-center gap-2">
                        <Calendar size={16} className="shrink-0 text-edge" />
                        {period}
                    </span>
                    <span className="flex items-center gap-2">
                        <MapPin size={16} className="shrink-0 text-edge" />
                        {location}
                    </span>
                </div>
            </div>
            {description && (
                <p className="reveal mt-2.5 max-w-xl text-light/90 [--i:2] [--x:-12px] [--y:0px] md:mt-2">{description}</p>
            )}
        </li>
    );
};

export default Timeline;
