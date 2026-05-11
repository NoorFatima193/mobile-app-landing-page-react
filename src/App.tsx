import { useEffect } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from './components/Navbar/page'
import Footer from './components/Footer/page'
import Header from './components/Header/page'

import Features from './pages/Features/page'
import About from './pages/About/page'
import Contact from './pages/Contact/page'
import Login from './pages/Login/page'
import Signup from './pages/Signup/page'
import Dashboard from './pages/Dashboard/page'

const Home = () => {
  useEffect(() => {
    console.log("Mobile App Landing Page Loaded 🚀");
  }, []);

  const downloadApp = () => {
    alert("Download Started Successfully 🚀");
  };

  return (
    <>
      <Header
        title="Welcome to Our Mobile App"
        description1="Smart, Fast and Secure Mobile Application for your daily life."
        description2="Manage your tasks, stay secure, and enjoy a modern user experience."
        isCentered={true}
      >
        <button className="btn primary-btn" onClick={downloadApp}>
          Download Now
        </button>
      </Header>

      <section className="card-container container">
        <div className="card center">
          <img src="/images/fast.jpg" alt="Fast Performance App Feature" />
          <h3>Fast Performance</h3>
          <p>Our app gives high speed and smooth performance.</p>
        </div>
        <div className="card center">
          <img src="/images/secure.jpg" alt="Secure Data Protection Feature" />
          <h3>Secure Data</h3>
          <p>Your data is fully protected with strong security.</p>
        </div>
        <div className="card center">
          <img src="/images/easy.jpg" alt="Easy to Use Interface Feature" />
          <h3>Easy to Use</h3>
          <p>Simple and beautiful interface for all users.</p>
        </div>
      </section>

      <section className="table-section container">
        <h2 className="center">Pricing Plans</h2>
        <table className="table">
          <tbody>
            <tr>
              <th>Plan</th>
              <th>Price</th>
              <th>Users</th>
            </tr>
            <tr>
              <td>Basic</td>
              <td>$10</td>
              <td>1 User</td>
            </tr>
            <tr>
              <td>Standard</td>
              <td>$20</td>
              <td>5 Users</td>
            </tr>
            <tr>
              <td>Premium</td>
              <td>$30</td>
              <td>Unlimited</td>
            </tr>
          </tbody>
        </table>
      </section>
    </>
  );
};

function App() {
  // Global scroll effect logic
  useEffect(() => {
    const handleScroll = () => {
      const nav = document.querySelector(".navbar");
      if (nav) {
        if (window.scrollY > 50) {
          nav.classList.add('scrolled');
        } else {
          nav.classList.remove('scrolled');
        }
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <BrowserRouter>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/features" element={<Features />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}

export default App
