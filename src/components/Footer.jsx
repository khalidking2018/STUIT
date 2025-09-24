import { Link } from "react-router-dom";

export default function Footer() {
  return (
    <footer className="foot">
      <div className="cont foot__cont">
        <div className="foot__1">
          <h4>
            <Link to="/" className="footer_logo">
              STUD!T
            </Link>
          </h4>
          <p>
            Your one stop solution for <br /> all study material.
          </p>
        </div>
        <div className="foot__2">
          <h4>Links</h4>
          <ul className="Links">
            <li>
              <a href="#top">Home</a>
            </li>
            <li>
              <a href="#">About</a>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </div>
        <div className="foot__privacy">
          <h4>Primacy</h4>
          <ul className="primacy">
            <li>
              <a href="">Privacy Policy</a>
            </li>
            <li>
              <a href="">Terms And Conditions</a>
            </li>
          </ul>
        </div>
        <div className="foot__3">
          <h4>Contact Us</h4>
          <div>
            <p>+91 930 456 7890</p>
            <p>Stud!t@gmail.com</p>
          </div>
          <ul className="foot__socials">
            <li>
              <a href="#">
                <i className="fa-brands fa-facebook"></i>
              </a>
            </li>
            <li>
              <a href="#">
                <i className="fa-brands fa-instagram"></i>
              </a>
            </li>
            <li>
              <a href="#">
                <i className="fa-brands fa-linkedin"></i>
              </a>
            </li>
            <li>
              <a href="#">
                <i className="fa-brands fa-square-twitter"></i>
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="copyright">Copyright &#169; STUD!T All Rights Reserved</p>
    </footer>
  );
}
