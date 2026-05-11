import React, { useState } from 'react';
import Header from '../../components/Header/page';

const Signup: React.FC = () => {
    const [formData, setFormData] = useState({ name: '', email: '', password: '', confirmPassword: '' });

    const validateSignup = (e: React.FormEvent) => {
        e.preventDefault();
        const { name, email, password, confirmPassword } = formData;
        if (!name || !email || !password || !confirmPassword) {
            alert("Please fill all fields ❌");
            return;
        }
        if (password !== confirmPassword) {
            alert("Passwords do not match ❌");
            return;
        }
        alert("Account Created Successfully ✅");
    };

    return (
        <>
            <Header 
                title="Create Your Account"
                description1="Join MobileApp today and unlock premium features, dashboard access, and secure services."
            />

            <section className="card-container">
                <div className="card">
                    <h3>⭐ Free Registration</h3>
                    <p>No hidden charges, completely free signup process.</p>
                </div>
                <div className="card">
                    <h3>🔐 Secure Platform</h3>
                    <p>Your data is protected with advanced security systems.</p>
                </div>
                <div className="card">
                    <h3>⚡ Fast Signup</h3>
                    <p>Create your account in less than 2 minutes.</p>
                </div>
                <div className="card">
                    <h3>📱 Mobile Friendly</h3>
                    <p>Fully optimized for mobile, tablet, and desktop devices.</p>
                </div>
                <div className="card">
                    <h3>🌍 Global Access</h3>
                    <p>Access your account from anywhere in the world.</p>
                </div>
            </section>

            <section className="container">
                <div className="header">
                    <h2>Registration Form</h2>
                    <p>Fill all details correctly to create your account.</p>
                </div>

                <form className="form" onSubmit={validateSignup}>
                    <label className="label">Full Name</label>
                    <input type="text" className="input" placeholder="Enter your full name" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />

                    <label className="label">Email Address</label>
                    <input type="email" className="input" placeholder="Enter your email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />

                    <label className="label">Password</label>
                    <input type="password" className="input" placeholder="Create password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />

                    <label className="label">Confirm Password</label>
                    <input type="password" className="input" placeholder="Confirm password" value={formData.confirmPassword} onChange={e => setFormData({...formData, confirmPassword: e.target.value})} />

                    <div className="center">
                        <button type="submit" className="btn primary-btn">Signup</button>
                    </div>
                </form>
            </section>

            <Header 
                title="Why Sign Up?"
            >
                <div className="card-container">
                    <div className="card">
                        <h3>✔ Personalized Experience</h3>
                        <p>Get features based on your usage.</p>
                    </div>
                    <div className="card">
                        <h3>✔ Dashboard Access</h3>
                        <p>Manage everything from your personal dashboard.</p>
                    </div>
                    <div className="card">
                        <h3>✔ Updates & Notifications</h3>
                        <p>Stay updated with latest improvements.</p>
                    </div>
                    <div className="card">
                        <h3>✔ 24/7 Support</h3>
                        <p>Our team is always available to help you.</p>
                    </div>
                    <div className="card">
                        <h3>✔ Data Backup</h3>
                        <p>Your data is always safely stored.</p>
                    </div>
                </div>
            </Header>

            <section className="container">
                <div className="header">
                    <h2>Frequently Asked Questions?</h2>
                </div>
                <div className="card-container">
                    <div className="card">
                        <h3>Is signup free?</h3>
                        <p>Yes, completely free for all users.</p>
                    </div>
                    <div className="card">
                        <h3>Can I update my details?</h3>
                        <p>Yes, you can edit your profile anytime.</p>
                    </div>
                    <div className="card">
                        <h3>Is my data safe?</h3>
                        <p>Yes, we use strong security systems.</p>
                    </div>
                </div>
            </section>
        </>
    );
};

export default Signup;
