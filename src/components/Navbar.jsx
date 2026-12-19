import React, { useState, useEffect, useRef } from 'react';
import { Link, scroller } from 'react-scroll';
import { Link as RouterLink, useNavigate, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

const MotionDiv = motion.div;

// Matches the h-16 bar, so a section's top edge lands exactly beneath it
const NAV_OFFSET = -64;

const Navbar = () => {
    const smooth = !useReducedMotion();
    const [isOpen, setIsOpen] = useState(false);
    const [isScrolled, setIsScrolled] = useState(false);
    const [isAtBottom, setIsAtBottom] = useState(false);
    const [section, setSection] = useState(null);
    const linksRef = useRef(null);
    const underlineRef = useRef(null);

    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 50) {
                setIsScrolled(true);
            } else {
                setIsScrolled(false);
            }
            setIsAtBottom(window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2);
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    const navigate = useNavigate();
    const location = useLocation();
    const pendingScroll = useRef(null);

    // After routing back to the homepage, scroll to the section that was clicked
    useEffect(() => {
        if (location.pathname === '/' && pendingScroll.current) {
            const target = pendingScroll.current;
            pendingScroll.current = null;
            scroller.scrollTo(target, { smooth, duration: 500, offset: NAV_OFFSET });
        }
    }, [location.pathname, smooth]);

    const handleSectionClick = (to) => {
        if (location.pathname !== '/') {
            pendingScroll.current = to;
            navigate('/');
        }
    };

    const navLinks = [
        { name: 'Home', to: 'home' },
        { name: 'About', to: 'about' },
        { name: 'Skills', to: 'skills' },
        { name: 'Experience', to: 'experience' },
        { name: 'Education', to: 'education' },
        { name: 'Contact', to: 'contact' },
        { name: 'Resource', href: '/resource', external: true },
        { name: 'Blogs', href: 'https://medium.com/@codethulo', external: true },
    ];

    const isCurrent = (href) => location.pathname === href;

    // On tall screens the page ends before Contact reaches the bar, so the bottom counts as Contact
    const currentSection = isCurrent('/') ? (isAtBottom ? 'contact' : section) : null;

    // Slides the underline to the current link; from hidden, it fades in on the spot instead
    useEffect(() => {
        const observer = new ResizeObserver(() => {
            const link = linksRef.current.querySelector('.is-active');
            const underline = underlineRef.current.style;
            underline.transitionProperty = smooth && underline.opacity === '1' ? 'opacity, transform' : 'opacity';
            underline.opacity = link ? '1' : '0';
            if (link) underline.transform = `translateX(${link.offsetLeft}px) scaleX(${link.offsetWidth})`;
        });
        observer.observe(linksRef.current);
        return () => observer.disconnect();
    }, [currentSection, location.pathname, smooth]);

    return (
        <nav className={`fixed top-0 z-50 w-full border-b bg-dark transition-colors duration-200 ${isScrolled || isOpen ? 'border-line' : 'border-transparent'}`}>
            <div className="wrap flex h-16 items-center justify-between">
                <RouterLink
                    to="/"
                    onClick={() => window.scrollTo({ top: 0, behavior: location.pathname === '/' && smooth ? 'smooth' : 'auto' })}
                    className="flex h-16 items-center text-2xl font-bold [font-stretch:85%]"
                >
                    Anjil Adhikari
                </RouterLink>

                <div ref={linksRef} className="relative -mr-2 hidden md:flex lg:-mr-3.5">
                    {navLinks.map((link) => {
                        if (link.external) {
                            if (link.href.startsWith('/')) {
                                return (
                                    <RouterLink
                                        key={link.name}
                                        to={link.href}
                                        aria-current={isCurrent(link.href) ? 'page' : undefined}
                                        className={`nav-link ${isCurrent(link.href) ? 'is-active' : ''}`}
                                    >
                                        {link.name}
                                    </RouterLink>
                                );
                            }
                            return (
                                <a key={link.name} href={link.href} target="_blank" rel="noopener noreferrer" className="nav-link">
                                    {link.name}
                                </a>
                            );
                        }
                        return (
                            <Link
                                key={link.name}
                                href="#/"
                                to={link.to}
                                smooth={smooth}
                                duration={500}
                                offset={NAV_OFFSET}
                                className={`nav-link ${currentSection === link.to ? 'is-active' : ''}`}
                                spy={true}
                                onSetActive={setSection}
                                onSetInactive={(to) => setSection((active) => (active === to ? null : active))}
                                onClick={() => handleSectionClick(link.to)}
                            >
                                {link.name}
                            </Link>
                        );
                    })}
                    <span ref={underlineRef} className="nav-underline" />
                </div>

                <button
                    type="button"
                    onClick={() => setIsOpen(!isOpen)}
                    aria-label={isOpen ? 'Close menu' : 'Open menu'}
                    aria-expanded={isOpen}
                    aria-controls="mobile-menu"
                    className="-mr-3 flex size-12 cursor-pointer items-center justify-center rounded-lg active:bg-raised md:hidden"
                >
                    {isOpen ? <X size={28} /> : <Menu size={28} />}
                </button>
            </div>

            {/* Mobile menu */}
            {isOpen && (
                <MotionDiv
                    id="mobile-menu"
                    initial={{ opacity: 0, y: smooth ? -8 : 0 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.18 }}
                    className="wrap max-h-[calc(100svh-4rem)] overflow-y-auto bg-dark pb-4 md:hidden"
                >
                    {navLinks.map((link) => {
                        if (link.external) {
                            if (link.href.startsWith('/')) {
                                return (
                                    <RouterLink
                                        key={link.name}
                                        to={link.href}
                                        aria-current={isCurrent(link.href) ? 'page' : undefined}
                                        className={`menu-link ${isCurrent(link.href) ? 'text-secondary' : ''}`}
                                        onClick={() => setIsOpen(false)}
                                    >
                                        {link.name}
                                    </RouterLink>
                                );
                            }
                            return (
                                <a
                                    key={link.name}
                                    href={link.href}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="menu-link"
                                    onClick={() => setIsOpen(false)}
                                >
                                    {link.name}
                                </a>
                            );
                        }
                        return (
                            <Link
                                key={link.name}
                                href="#/"
                                to={link.to}
                                smooth={smooth}
                                duration={500}
                                offset={NAV_OFFSET}
                                onClick={() => { setIsOpen(false); handleSectionClick(link.to); }}
                                className="menu-link"
                            >
                                {link.name}
                            </Link>
                        );
                    })}
                </MotionDiv>
            )}
        </nav>
    );
};

export default Navbar;
