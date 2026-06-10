import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faTwitter, faFacebook, faInstagram } from '@fortawesome/free-brands-svg-icons';
import DvsaLogo from './DVSA';
import PassPlusLogo from './PassPlus';
import { Link } from 'react-router-dom';

const Footer = () => {
  return (
    <footer className="footer bg-gray-100 text-center py-6 mt-0">
      <div className="flex justify-evenly text-2xl">
        <a href="https://twitter.com/DrivingAmigo" target="_blank" rel="noreferrer">
          <FontAwesomeIcon icon={faTwitter} className="text-[#1DA1F2] relative z-10" size="xl" />
        </a>

        <a href="https://facebook.com/AmigoDriving5chool" target="_blank" rel="noreferrer">
          <FontAwesomeIcon icon={faFacebook} className="text-[#1877F2] relative z-10" size="xl" />
        </a>

        <a href="https://instagram.com/amigo_driving_school" target="_blank" rel="noreferrer">
          <FontAwesomeIcon icon={faInstagram} className="text-[#E1306C] relative z-10" size="xl" />
        </a>
        <DvsaLogo />
        <PassPlusLogo />
      </div>

      <div className="flex flex-col md:flex-row justify-evenly items-start gap-[10px] mt-5 ml-5 relative z-[9999]">
        <div className="flex flex-col items-start">
          <h2 className="text-gray-800 text-lg font-semibold">Useful Links</h2>
          <ul className="flex flex-col justify-start space-y-2 text-gray-600 border-l border-r border-gray-300 pl-4 pr-4 text-left">
            <li>
              <Link to="/prices" className="text-gray-600 hover:text-gray-800">
                Pricing
              </Link>
            </li>
            <li>
              <Link to="/lesson-areas" className="text-gray-600 hover:text-gray-800">
                Lesson Areas
              </Link>
            </li>
            <li>
              <Link to="/about" className="text-gray-600 hover:text-gray-800">
                About
              </Link>
            </li>
          </ul>
        </div>

        <div className="flex flex-col items-start mt-4 md:mt-0">
          <h2 className="text-gray-800 text-lg font-semibold">Support & Legal</h2>
          <ul className="flex flex-col justify-start space-y-2 text-gray-600 border-l border-r border-gray-300 pl-4 pr-4 text-left">
            <li>
              <Link to="/contact" className="text-gray-600 hover:text-gray-800">
                Contact
              </Link>
            </li>
            <li>
              <Link to="/privacy-policy" className="text-gray-600 hover:text-gray-800">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link to="/terms-of-service" className="text-gray-600 hover:text-gray-800">
                Terms of Service
              </Link>
            </li>
            <li>
              <Link to="/bookings" className="text-gray-600 hover:text-gray-800">
                Bookings
              </Link>
            </li>
          </ul>
        </div>

      </div>

      <hr className="border-gray-300 my-4" />
      <p className="text-gray-600 text-sm text-left mt-4 px-5">
        &copy; 2024 Amigo Driving. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;