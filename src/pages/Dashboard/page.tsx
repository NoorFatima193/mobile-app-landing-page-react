import React from 'react';
import { Link } from 'react-router-dom';

const Dashboard: React.FC = () => {
    return (
        <>

            {/* Header Section */}

            <header className="dashboard-header center">

                <h1>Welcome to Your Dashboard 👋</h1>

                <p>
                    This mobile application dashboard is developed to provide users
                    with a centralized system for accessing all important services
                    and pages efficiently.
                </p>

                <p>
                    The project is built using React JS TypeScript and follows
                    a modern component-based architecture for better performance
                    and code organization.
                </p>

                <p>
                    Explore the modules below and manage your activities easily
                    from one place.
                </p>

            </header>

            {/* Intro Section */}

            <section className="header center">

                <p>
                    Use the cards below to navigate through different modules
                    such as features, authentication, support, and homepage access.
                </p>

                <p>
                    Everything is organized to help you save time and
                    improve user experience.
                </p>

            </section>

            {/* Navigation Cards */}

            <main className="dashboard-grid">

                {/* App Features */}

                <Link to="/features" className="card-link">

                    <div className="card">

                        <h3>📱 App Features</h3>

                        <p>
                            Explore advanced mobile app features including
                            live chat, cloud storage, security tools,
                            notifications, and modern UI components.
                        </p>

                        <p>
                            This section explains all functionalities
                            available inside the application.
                        </p>

                        <p>
                            <strong>View Features →</strong>
                        </p>

                    </div>

                </Link>

                {/* About Us */}

                <Link to="/about" className="card-link">

                    <div className="card">

                        <h3>ℹ️ About Us</h3>

                        <p>
                            Learn about the purpose, goals, and development
                            process of the mobile application.
                        </p>

                        <p>
                            Get information about technologies used,
                            team members, and project background.
                        </p>

                        <p>
                            <strong>Learn More →</strong>
                        </p>

                    </div>

                </Link>

                {/* Contact */}

                <Link to="/contact" className="card-link">

                    <div className="card">

                        <h3>📞 Contact Support</h3>

                        <p>
                            Contact our support team for help,
                            report issues, ask questions,
                            or share suggestions.
                        </p>

                        <p>
                            We are always ready to assist users
                            and provide the best support services.
                        </p>

                        <p>
                            <strong>Contact Now →</strong>
                        </p>

                    </div>

                </Link>

                {/* Login */}

                <Link to="/login" className="card-link">

                    <div className="card">

                        <h3>🔐 Login</h3>

                        <p>
                            Access your account securely using
                            your email and password credentials.
                        </p>

                        <p>
                            Authentication protects user accounts
                            and maintains account privacy.
                        </p>

                        <p>
                            <strong>Login Now →</strong>
                        </p>

                    </div>

                </Link>

                {/* Signup */}

                <Link to="/signup" className="card-link">

                    <div className="card">

                        <h3>📝 Signup</h3>

                        <p>
                            Create a new account and become part
                            of our mobile application system.
                        </p>

                        <p>
                            The signup process is simple and allows
                            users to access all application services.
                        </p>

                        <p>
                            <strong>Create Account →</strong>
                        </p>

                    </div>

                </Link>

                {/* Home */}

                <Link to="/" className="card-link">

                    <div className="card">

                        <h3>🏠 Home</h3>

                        <p>
                            Return to the main landing page
                            of the mobile application anytime.
                        </p>

                        <p>
                            Explore homepage content, services,
                            and overall project information.
                        </p>

                        <p>
                            <strong>Go to Home →</strong>
                        </p>

                    </div>

                </Link>

            </main>

            {/* Statistics Section */}

            <section className="header center">

                <h2>Application Statistics 📊</h2>

                <p>
                    The mobile application continues to improve user engagement
                    and system performance through modern technologies.
                </p>

                <div className="card-container">

                    <div className="card">

                        <h3>1000+ Users</h3>

                        <p>
                            Thousands of users can access and use
                            the application efficiently.
                        </p>

                    </div>

                    <div className="card">

                        <h3>24/7 Support</h3>

                        <p>
                            Support services are available anytime
                            for user assistance and guidance.
                        </p>

                    </div>

                    <div className="card">

                        <h3>Secure System</h3>

                        <p>
                            Advanced authentication methods improve
                            account and data security.
                        </p>

                    </div>

                </div>

            </section>

            {/* Benefits Section */}

            <section className="header center">

                <h2>Why Choose Our Application? ⭐</h2>

                <p>
                    Our mobile application is designed to provide users
                    with speed, security, and simplicity.
                </p>

                <div className="card-container">

                    <div className="card">

                        <h3>✔ User Experience</h3>

                        <p>
                            Clean interface improves usability
                            and navigation experience.
                        </p>

                    </div>

                    <div className="card">

                        <h3>✔ High Performance</h3>

                        <p>
                            Optimized React structure improves
                            application speed and responsiveness.
                        </p>

                    </div>

                    <div className="card">

                        <h3>✔ Reliable Services</h3>

                        <p>
                            Users can depend on secure
                            and stable system functionality.
                        </p>

                    </div>

                </div>

            </section>

            {/* Dashboard Guide */}

            <section className="header center">

                <h2>Dashboard Guide 📈</h2>

                <p>
                    The dashboard is designed with important principles
                    to provide a smooth and user-friendly experience.
                </p>

                <div className="card-container">

                    <div className="card">

                        <h3>✔ Secure Authentication</h3>

                        <p>
                            Login and signup systems protect user accounts
                            from unauthorized access.
                        </p>

                    </div>

                    <div className="card">

                        <h3>✔ Responsive Design</h3>

                        <p>
                            The dashboard works efficiently on desktop,
                            tablet, and mobile devices.
                        </p>

                    </div>

                    <div className="card">

                        <h3>✔ Easy Accessibility</h3>

                        <p>
                            Simple navigation helps users access
                            all sections without confusion.
                        </p>

                    </div>

                    <div className="card">

                        <h3>✔ Modern Interface</h3>

                        <p>
                            Modern layouts and organized cards
                            improve visual appearance.
                        </p>

                    </div>

                    <div className="card">

                        <h3>✔ Fast Navigation</h3>

                        <p>
                            React Router provides smooth page navigation
                            without unnecessary reloads.
                        </p>

                    </div>

                    <div className="card">

                        <h3>✔ Organized Components</h3>

                        <p>
                            Component-based structure makes
                            code reusable and manageable.
                        </p>

                    </div>

                </div>

            </section>


        </>
    );
};

export default Dashboard;