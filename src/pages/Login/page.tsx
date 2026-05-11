import React, { useState } from 'react';
import Header from '../../components/Header/page';

const Login: React.FC = () => {
    const [formData, setFormData] = useState({ email: '', password: '' });

    const validateLogin = (e: React.FormEvent) => {
        e.preventDefault();
        const { email, password } = formData;
        if (!email || !password) {
            alert("Please fill all fields ❌");
            return;
        }
        alert("Login Successful ✅");
    };

    return (
        <>
            <Header 
                title="Welcome Back 👋"
                description1="Login to your account to access all features of the Mobile App including dashboard, settings, and updates."
                description2="Secure login system ensures your personal data remains protected at all times."
                isCentered={true}
            />

            <section className="card-container container">
                <div className="card center">
                    <h3>🔐 Secure Login</h3>
                    <p>Your account is protected with advanced encryption and secure authentication system.</p>
                </div>
                <div className="card center">
                    <h3>⚡ Fast Access</h3>
                    <p>Login process is optimized for quick access without delays or loading issues.</p>
                </div>
                <div className="card center">
                    <h3>📱 Multi Device Support</h3>
                    <p>Access your account from mobile, tablet, or desktop anytime, anywhere.</p>
                </div>
            </section>

            <section className="container">
                <div className="header center">
                    <h2>User Login Form 🧾</h2>
                    <p>Please enter your registered email and password to continue.</p>
                    <p>Make sure your credentials are correct to avoid login errors.</p>
                </div>

                <form className="form" onSubmit={validateLogin}>
                    <label className="label">Email Address</label>
                    <input type="email" className="input" placeholder="Enter your email" value={formData.email} onChange={e => setFormData({...formData, email: e.target.value})} />

                    <label className="label">Password</label>
                    <input type="password" className="input" placeholder="Enter your password" value={formData.password} onChange={e => setFormData({...formData, password: e.target.value})} />

                    <div className="center">
                        <button type="submit" className="btn primary-btn">Login</button>
                    </div>
                </form>
            </section>

            <Header 
                title="Need Help? ❓"
                description1="If you are facing any issue while logging in, you can check the help cards below."
                isCentered={true}
            >
                <div className="card-container">
                    <div className="card">
                        <h3>🔑 Forgot Password</h3>
                        <p>Reset your password easily using your registered email address.</p>
                    </div>
                    <div className="card">
                        <h3>📝 New User</h3>
                        <p>Create a new account from the signup page in just a few steps.</p>
                    </div>
                    <div className="card">
                        <h3>📞 Support Team</h3>
                        <p>Contact our support team for login or technical assistance anytime.</p>
                    </div>
                </div>
            </Header>

            <section className="card-container container">
                <div className="card center">
                    <h3>🛡️ Account Safety</h3>
                    <p>We use strong security systems to protect your personal data.</p>
                </div>
                <div className="card center">
                    <h3>📡 Real-Time Monitoring</h3>
                    <p>Suspicious activity is monitored to keep your account safe.</p>
                </div>
                <div className="card center">
                    <h3>🔒 Data Protection</h3>
                    <p>Your login information is never shared or exposed to third parties.</p>
                </div>
            </section>
        </>
    );
};

export default Login;
