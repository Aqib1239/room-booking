import './Header.css';
import { Link } from 'react-router-dom';

const Header = () => {
    return (
        <div>
            <div className='row m-auto header-base'>
                <div className='col-4 header-topic'>Room <i className="fa-solid fa-cart-flatbed-suitcase"></i></div>
                <div className='col-8 header-menu'>
                    <Link to="/">Home</Link>
                    <a href="#footer">About Us</a>
                    <Link to="/login">UserLogin</Link>
                    <Link to="/adminlogin">AdminLogin</Link>
                    <Link to="/signup">Signup</Link>
                </div>
            </div>
        </div>
    );
};

export default Header;
