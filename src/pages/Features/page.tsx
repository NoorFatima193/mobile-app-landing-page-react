import React from 'react';
import Header from '../../components/Header/page';

const Features: React.FC = () => {
    return (
        <>
            <Header 
                title="Our App Features"
                description1="Discover powerful and modern tools designed to improve your daily digital experience."
                description2="MobileApp combines speed, security, and simplicity in one platform."
            />

            <section className="card-container container">
                <div className="card center">
                    <h3>💬 Live Chat</h3>
                    <p>Instant messaging system for real-time communication with users and support team.</p>
                </div>
                <div className="card center">
                    <h3>☁️ Cloud Backup</h3>
                    <p>Secure cloud storage to save your important data anytime, anywhere.</p>
                </div>
                <div className="card center">
                    <h3>🛠️ 24/7 Support</h3>
                    <p>Round-the-clock assistance for all technical and user issues.</p>
                </div>
                <div className="card center">
                    <h3>⚡ Fast Performance</h3>
                    <p>Optimized system for smooth, fast and lag-free experience.</p>
                </div>
                <div className="card center">
                    <h3>🔒 Secure Login</h3>
                    <p>Advanced authentication system to protect user accounts and data.</p>
                </div>
                <div className="card center">
                    <h3>📊 Smart Dashboard</h3>
                    <p>Easy-to-use dashboard to manage all your activities efficiently.</p>
                </div>
                <div className="card center">
                    <h3>🔔 Instant Notifications</h3>
                    <p>Get real-time alerts for updates, messages, and system activities.</p>
                </div>
                <div className="card center">
                    <h3>🎨 Modern UI Design</h3>
                    <p>Clean, attractive, and user-friendly interface for better experience.</p>
                </div>
                <div className="card center">
                    <h3>📶 Offline Mode</h3>
                    <p>Access important features even without internet connection.</p>
                </div>
                <div className="card center">
                    <h3>⚙️ Custom Settings</h3>
                    <p>Personalize your app experience according to your preferences.</p>
                </div>
            </section>

            <Header 
                title="Why Choose Our App?"
                description1="We focus on performance, security, and user satisfaction."
                description2="Thousands of users trust MobileApp for daily use."
            />

            <section className="card-container container">
                <div className="card center">
                    <h3>🚀 Easy to Use</h3>
                    <p>Simple interface designed for beginners and professionals.</p>
                </div>
                <div className="card center">
                    <h3>📱 Mobile Friendly</h3>
                    <p>Fully responsive design that works on all devices.</p>
                </div>
                <div className="card center">
                    <h3>🌍 Global Access</h3>
                    <p>Access your account from anywhere in the world.</p>
                </div>
            </section>

            <Header 
                title="Our Commitment"
                description1="We aim to provide a secure, fast, and reliable digital platform for all users."
                description2="Your satisfaction and data security are our top priorities."
            />
        </>
    );
};

export default Features;
