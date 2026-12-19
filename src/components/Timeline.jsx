import React from 'react';
import { Calendar, MapPin } from 'lucide-react';

// A filled marker means the role is ongoing; a hollow one means it has ended
const Timeline = ({ items }) => (
    <ol className="lg:pt-2">
        {items.map(({ title, organization, location, period, description }) => (
            <li key={title + organization} className="group relative pb-8 pl-8 last:pb-0 md:pb-10 md:pl-10">
                <span className="absolute top-3 bottom-[-0.75rem] left-[5px] w-px bg-line group-last:hidden" />
                <span
                    className={`absolute top-[7px] left-0 size-[11px] rotate-45 border-2 ${
                        period.includes('Present') ? 'border-secondary bg-secondary' : 'border-edge bg-dark'
                    }`}
                />
                <div className="md:grid md:grid-cols-[1fr_14rem] md:gap-8">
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
                {description && <p className="mt-2.5 max-w-xl text-light/90 md:mt-2">{description}</p>}
            </li>
        ))}
    </ol>
);

export default Timeline;
