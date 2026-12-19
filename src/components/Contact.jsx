import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';
import Section from './Section';
import useReveal from '../hooks/useReveal';

const Contact = () => {
    const [formRef, isFormRevealed] = useReveal();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState({ type: '', message: '' });

    const sendEmail = (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setStatus({ type: '', message: '' });


        // 1. Manually grab the data from the form
        const currentForm = formRef.current;
        const templateParams = {
            user_name: currentForm.user_name.value,
            user_email: currentForm.user_email.value,
            subject: currentForm.subject.value,
            message: currentForm.message.value,
        };

        // 2. Send the email
        emailjs.send(
            import.meta.env.VITE_EMAILJS_SERVICE_ID,
            import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
            templateParams, // Pass the object we created above
            import.meta.env.VITE_EMAILJS_PUBLIC_KEY
        )
            .then(() => {
                setStatus({ type: 'success', message: 'Message sent successfully!' });
                formRef.current.reset();
            }, (error) => {
                console.error("EmailJS Error:", error); // Log the full error for debugging
                setStatus({ type: 'error', message: 'Something went wrong. Please try again.' });
            })
            .finally(() => {
                setIsSubmitting(false);
                setTimeout(() => setStatus({ type: '', message: '' }), 5000);
            });
    };

    return (
        <Section
            id="contact"
            title="Get In Touch"
            intro="Interested in collaborating or have a project in mind? Let's discuss how we can work together."
            className="bg-deep pb-10 md:pb-14 lg:pb-16"
            aside={
                <div className="reveal mt-7 [--i:2] lg:mt-9">
                    <h3 className="text-xl leading-tight font-semibold">Contact Information</h3>
                    <div className="mt-4 flex flex-col gap-3.5 md:flex-row md:gap-10 lg:flex-col lg:gap-4">
                        <ContactItem icon={<Mail size={20} />} title="Email" value="anjil.adk@gmail.com" />
                        <ContactItem icon={<Phone size={20} />} title="Phone" value="+61XXXXXXXX" />
                        <ContactItem icon={<MapPin size={20} />} title="Location" value="Geelong, Victoria, Australia" />
                    </div>
                </div>
            }
        >
            <form
                ref={formRef}
                onSubmit={sendEmail}
                className={`reveal space-y-4 rounded-lg border border-line bg-dark p-4 sm:p-6 ${isFormRevealed ? 'is-in' : ''}`}
            >
                <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                        <label htmlFor="contact-name" className="mb-1.5 block text-base leading-snug font-medium">Name</label>
                        <input
                            id="contact-name"
                            type="text"
                            name="user_name" // Required for EmailJS
                            autoComplete="name"
                            required
                            className="field"
                            placeholder="John Doe"
                        />
                    </div>
                    <div>
                        <label htmlFor="contact-email" className="mb-1.5 block text-base leading-snug font-medium">Email</label>
                        <input
                            id="contact-email"
                            type="email"
                            name="user_email" // Required for EmailJS
                            autoComplete="email"
                            required
                            className="field"
                            placeholder="john@example.com"
                        />
                    </div>
                </div>

                <div>
                    <label htmlFor="contact-subject" className="mb-1.5 block text-base leading-snug font-medium">Subject</label>
                    <input
                        id="contact-subject"
                        type="text"
                        name="subject" // Required for EmailJS
                        required
                        className="field"
                        placeholder="Project Inquiry"
                    />
                </div>

                <div>
                    <label htmlFor="contact-message" className="mb-1.5 block text-base leading-snug font-medium">Message</label>
                    <textarea
                        id="contact-message"
                        name="message" // Required for EmailJS
                        required
                        rows="4"
                        className="field resize-none"
                        placeholder="Your message here..."
                    />
                </div>

                <div className="pt-1 sm:flex sm:items-center">
                    <button type="submit" disabled={isSubmitting} className="btn btn-primary group w-full shrink-0 sm:w-auto">
                        {isSubmitting ? (
                            <>
                                <Loader2 className="animate-spin" size={20} />
                                Sending...
                            </>
                        ) : (
                            <>
                                <Send size={20} className="transition-transform duration-200 ease-settle motion-safe:group-hover:translate-x-0.5 motion-safe:group-hover:-translate-y-0.5" />
                                Send Message
                            </>
                        )}
                    </button>

                    <div role="status">
                        {status.message && (
                            <p className={`mt-3 leading-snug font-medium sm:mt-0 sm:ml-5 ${status.type === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                                {status.message}
                            </p>
                        )}
                    </div>
                </div>
            </form>
        </Section>
    );
};

const ContactItem = ({ icon, title, value }) => (
    <div className="flex items-center gap-3.5">
        <span className="shrink-0 text-secondary">{icon}</span>
        <div>
            <h4 className="text-[0.9375rem] leading-tight text-muted">{title}</h4>
            <p className="mt-0.5 leading-tight font-medium">{value}</p>
        </div>
    </div>
);

export default Contact;
