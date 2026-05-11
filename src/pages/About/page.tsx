import React from 'react';
import Header from '../../components/Header/page';

const About: React.FC = () => {
    return (
        <>
            <Header 
                title="About Our Mobile App"
                description1="We are dedicated to revolutionizing how you interact with technology. Our application is built with the user in mind, ensuring that every feature serves a purpose. We combine high-end security with a seamless user interface to give you the best mobile experience possible in 2026."
                isCentered={true}
            />

            <h2 className="center">Our Core Objectives</h2>
            <section className="card-container container">
                <div className="card center">
                    <h3>User Privacy</h3>
                    <p>We implement end-to-end encryption to ensure your personal data remains strictly confidential and secure.</p>
                </div>
                <div className="card center">
                    <h3>High Speed</h3>
                    <p>Our optimized servers guarantee a lag-free experience, allowing you to manage tasks in real-time.</p>
                </div>
                <div className="card center">
                    <h3>24/7 Support</h3>
                    <p>Our dedicated team is always available to help you navigate through any technical challenges instantly.</p>
                </div>
            </section>

            <h2 className="center">Our Global Impact</h2>
            <section className="card-container container">
                <div className="card center">
                    <h3>1M+ Downloads</h3>
                    <p>Trusted by over a million users worldwide for daily task management and professional organization.</p>
                </div>
                <div className="card center">
                    <h3>50+ Countries</h3>
                    <p>Our app is localized in multiple languages to support a diverse community of global users.</p>
                </div>
                <div className="card center">
                    <h3>Top Rated</h3>
                    <p>Ranked as the #1 productivity tool by tech critics and users alike for three consecutive years.</p>
                </div>
            </section>

            <h2 className="center">Mission & Vision</h2>
            <section className="card-container container">
                <div className="card center">
                    <h3>Our Mission</h3>
                    <p>To provide smart digital solutions that empower everyday users to achieve more with less effort.</p>
                </div>
                <div className="card center">
                    <h3>Our Vision</h3>
                    <p>To become the most reliable mobile platform globally by setting new benchmarks in innovation.</p>
                </div>
            </section>
        </>
    );
};

export default About;
