import React, { useRef, useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2 } from 'lucide-react';
import emailjs from '@emailjs/browser';
import Section from './Section';

const Contact = () => {
    const formRef = useRef();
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
            introClass="text-white"
            className="bg-primary"
            aside={
                <div className="mt-8 lg:mt-12">
                    <h3 className="text-xl font-semibold">Contact Information</h3>
                    <div className="mt-4 space-y-4">
                        <ContactItem icon={<Mail />} title="Email" value="anjil.adk@gmail.com" />
                        <ContactItem icon={<Phone />} title="Phone" value="+61XXXXXXXX" />
                        <ContactItem icon={<MapPin />} title="Location" value="Geelong, Victoria, Australia" />
                    </div>
                </div>
            }
        >
            <form
                ref={formRef}
                onSubmit={sendEmail}
                className="-mx-2 space-y-5 rounded-xl bg-dark p-5 sm:mx-0 md:p-8"
            >
                <div className="grid gap-5 md:grid-cols-2">
                    <div>
                        <label htmlFor="contact-name" className="mb-1.5 block font-medium">Name</label>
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
                        <label htmlFor="contact-email" className="mb-1.5 block font-medium">Email</label>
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
                    <label htmlFor="contact-subject" className="mb-1.5 block font-medium">Subject</label>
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
                    <label htmlFor="contact-message" className="mb-1.5 block font-medium">Message</label>
                    <textarea
                        id="contact-message"
                        name="message" // Required for EmailJS
                        required
                        rows="4"
                        className="field resize-none"
                        placeholder="Your message here..."
                    />
                </div>

                <div role="status">
                    {status.message && (
                        <p className={`rounded-lg border px-4 py-3 font-medium ${status.type === 'success' ? 'border-green-400 text-green-400' : 'border-red-400 text-red-400'}`}>
                            {status.message}
                        </p>
                    )}
                </div>

                <button type="submit" disabled={isSubmitting} className="btn btn-primary w-full">
                    {isSubmitting ? (
                        <>
                            <Loader2 className="animate-spin" size={20} />
                            Sending...
                        </>
                    ) : (
                        <>
                            <Send size={20} />
                            Send Message
                        </>
                    )}
                </button>
            </form>
        </Section>
    );
};

const ContactItem = ({ icon, title, value }) => (
    <div className="flex items-center gap-4">
        <span className="shrink-0">{icon}</span>
        <div>
            <h4 className="text-base leading-tight">{title}</h4>
            <p className="text-lg leading-tight font-semibold">{value}</p>
        </div>
    </div>
);

export default Contact;
