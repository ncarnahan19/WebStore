import './App.css'
import Menu from './components/Menu'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import Home from './components/Home';
import About from './components/About';
import Store from './components/Store';
import ContactUs from './components/ContactUs';
//import Contact from './components/contact_us';

function App() {

  return (
    <>
    <Router>
          <nav>
            <Link to="/">Home</Link> |
            <Link to="/About">About</Link>
            <Link to="/Store">Store</Link>
            <Link to="/ContactUs">ContactUs</Link>
          </nav>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/About" element={<About />} />
            <Route path="/Store" element={<Store />} />
            <Route path="/ContactUs" element={<ContactUs />} />
          </Routes>
    </Router>

    <div className='fixedNavbar'>
      <Menu/>
    </div>
    </>

  );
}

export default App
