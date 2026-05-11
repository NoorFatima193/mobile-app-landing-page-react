import React, { useState } from 'react';
import Header from '../../components/Header/page';

const Contact: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', message: '' });

    const validateContact = (e: React.FormEvent) => {
        e.preventDefault();
        const { name, email, message } = formData;
        if (!name || !email || !message) {
            alert("Please fill all fields ❌");
            return;
        }
        alert("Message Sent Successfully ✅");
        setFormData({ name: '', email: '', message: '' });
    };

    return (
        <>
            <Header 
                title="Contact Us"
                description1="We are always ready to assist you with any questions, technical issues, or feedback."
                description2="Our support team ensures quick response and reliable solutions for every user."
                isCentered={true}
            />

            <section className="card-container container">
                <div className="card center">
                    <h3>📞 Phone Support</h3>
                    <p>+92 300 0000000</p>
                    <p>Available Monday to Saturday</p>
                </div>
                <div className="card center">
                    <h3>📧 Email Support</h3>
                    <p>support@mobileapp.com</p>
                    <p>Response within 24 hours</p>
                </div>
                <div className="card center">
                    <h3>📍 Office Location</h3>
                    <p>Gujranwala, Punjab, Pakistan</p>
                    <p>Visit by appointment only</p>
                </div>
            </section>

            <Header 
                title="💡 Why Contact Us?"
                description1="We provide fast, secure, and reliable support for all MobileApp users."
                isCentered={true}
            />

            <section className="container">
                <form className="form" onSubmit={validateContact}>
                    <label className="label">Your Name</label>
                    <input type="text" className="input" placeholder="Enter your name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />

                    <label className="label">Email Address</label>
                    <input type="email" className="input" placeholder="Enter your email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />

                    <label className="label">Message</label>
                    <textarea className="input" rows={5} placeholder="Write your message" value={formData.message} onChange={e => setFormData({...formData, message: e.target.value})}></textarea>

                    <div className="center">
                        <button type="submit" className="btn primary-btn">
                            Send Message
                        </button>
                    </div>
                </form>
            </section>

            <section className="card-container container">
                <div className="card center">
                    <h3>🚨 Emergency Support</h3>
                    <p>Instant help for urgent technical problems anytime.</p>
                </div>
                <div className="card center">
                    <h3>💬 Live Chat</h3>
                    <p>Talk directly with our support team in real-time.</p>
                </div>
                <div className="card center">
                    <h3>🛠 Technical Assistance</h3>
                    <p>We solve login, bugs, and app issues quickly.</p>
                </div>
                <div className="card center">
                    <h3>⚡ Priority Response</h3>
                    <p>Urgent queries are handled on top priority.</p>
                </div>
                <div className="card center">
                    <h3>📞 Direct Helpline</h3>
                    <p>Call us directly for immediate human support.</p>
                </div>
                <div className="card center">
                    <h3>📨 Feedback System</h3>
                    <p>Share your suggestions to improve our app.</p>
                </div>
            </section>
        </>
    );
};

export default Contact;
