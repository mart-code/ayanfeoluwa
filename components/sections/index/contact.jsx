import Section from '../../structure/section';
import Container from '../../structure/container';
import SectionTitle from '../../blocks/section.title.block';
import { useState } from 'react';

import contactStyles from '../../../styles/sections/index/contact.module.scss';

export default function Contact() {
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        message: ''
    });
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [submitStatus, setSubmitStatus] = useState({ success: null, message: '' });

    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({
            ...prev,
            [name]: value
        }));
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setIsSubmitting(true);
        setSubmitStatus({ success: null, message: 'Sending message...' });

        try {
            const response = await fetch('https://formsubmit.co/ajax/56c23fd243e367bbb2e359b6463dd709', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'Accept': 'application/json'
                },
                body: JSON.stringify({
                    name: formData.name,
                    email: formData.email,
                    message: formData.message,
                    _subject: 'New Contact Form Submission',
                    _template: 'table',
                    _captcha: 'false'
                })
            });

            const result = await response.json();
            
            if (result.success === 'true') {
                setSubmitStatus({ success: true, message: 'Message sent successfully! I\'ll get back to you soon.' });
                setFormData({ name: '', email: '', message: '' });
            } else {
                throw new Error(result.message || 'Failed to send message');
            }
        } catch (error) {
            console.error('Error submitting form:', error);
            setSubmitStatus({ 
                success: false, 
                message: `Error: ${error.message || 'Failed to send message. Please try again later.'}`
            });
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <Section classProp={`${contactStyles.section} borderBottom`}>
            <Container spacing={['verticalXXXLrg']}>
                <SectionTitle
                    title="Get In Touch"
                    preTitle="Contact"
                    subTitle="Have a project in mind or want to chat? Drop me a message!"
                />
                <div className={contactStyles.contactContainer} id='contact'>
                    <form onSubmit={handleSubmit} className={contactStyles.contactForm}>
                        <div className={contactStyles.formGroup}>
                            <label htmlFor="name" className={contactStyles.formLabel}>Name</label>
                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={formData.name}
                                onChange={handleChange}
                                className={contactStyles.formInput}
                                required
                                disabled={isSubmitting}
                            />
                        </div>
                        
                        <div className={contactStyles.formGroup}>
                            <label htmlFor="email" className={contactStyles.formLabel}>Email</label>
                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={formData.email}
                                onChange={handleChange}
                                className={contactStyles.formInput}
                                required
                                disabled={isSubmitting}
                            />
                        </div>
                        
                        <div className={contactStyles.formGroup}>
                            <label htmlFor="message" className={contactStyles.formLabel}>Message</label>
                            <textarea
                                id="message"
                                name="message"
                                value={formData.message}
                                onChange={handleChange}
                                className={`${contactStyles.formInput} ${contactStyles.textarea}`}
                                rows="5"
                                required
                                disabled={isSubmitting}
                            ></textarea>
                        </div>
                        
                        <div className={contactStyles.formActions}>
                            <button 
                                type="submit" 
                                className={`${contactStyles.submitButton} button`}
                                disabled={isSubmitting}
                            >
                                {isSubmitting ? 'Sending...' : 'Send Message'}
                            </button>
                        </div>
                        
                        {submitStatus.message && (
                            <div className={`${contactStyles.statusMessage} ${submitStatus.success !== null ? 
                                (submitStatus.success ? contactStyles.success : contactStyles.error) : ''}`}>
                                {submitStatus.message}
                            </div>
                        )}
                    </form>
                </div>
            </Container>
        </Section>
    );
}