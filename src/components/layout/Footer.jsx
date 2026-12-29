import '../../styles/Footer.css';
import { Link } from 'react-router-dom';

function Footer(){
    return(
        <footer className='footer'>
            <div className='footer-container'>
                <div className='footer-about' id='about'>
                    <h2>Mossora</h2>
                    <p>Bring nature closer to your home
                       with beautiful terrariums and mini gardens.</p>
                </div>
                <div className='footer-links'>
                    <h3>Quick Links</h3>
                    <Link to="/">Home</Link>
                    <Link to="/products">Shop</Link>
                    <a href="#about">About</a>
                </div>
                <div className='footer-links'>
                    <h3>Customer Service</h3>
                    <Link to="/cart">My Cart</Link>
                    <Link to="/wishlist">Wishlist</Link>
                    <Link to="/orders">My Orders</Link>
                </div>
                <div className='footer-conttact' id="contact">
                    <h3>Contact Us</h3>
                    <p>Email:support@mossora.com</p>
                    <p>Phone: +91 9048xxxxxx</p>
                </div>
                <div className='footer-button'>
                    <p>© 2026 Mossora. All Rights Reserved.</p>
                </div>
            </div>
        </footer>
    )
}

export default Footer;