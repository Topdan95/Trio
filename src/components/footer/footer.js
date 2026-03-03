import "./footer.css";
import logo from "../../images/logo.svg";
import phone from "../../images/telephone.svg";
import email from "../../images/email.svg";
import location from "../../images/location.svg";

function footer() {
  return (
    <footer className="footer">
      <div className="footer-logo">
        <img src={logo} alt="trio" />
      </div>

      <hr />

      <div className="footer-content">
        {/* Reach Us */}
        <div>
          <h4>Reach Us</h4>
          <p><img src={phone} alt="telephone number" /><span>+2347039362491</span></p>
          <p><img src={email} alt="email address" /><span>susanojeley7@gmail.com</span></p>
          <p>
          <img src={location} alt="Address" /><span>Ajegunle, Bodeolude,
            <br />
            Abeokuta, Ogun State, Nigeria.</span>
          </p>
        </div>

        {/* Company */}
        <div>
          <h4>Company</h4>
          <p>About</p>
          <p>Contact</p>
          <p>Blogs</p>
        </div>

        {/* Legal */}
        <div>
          <h4>Legal</h4>
          <p>Privacy Policy</p>
          <p>Terms & Service</p>
          <p>Terms of Use</p>
          <p>Refund Policy</p>
        </div>

        {/* Quick Links */}
        <div>
          <h4>Quick Links</h4>
          <p>Downloads</p>
          <p>Forum</p>
        </div>
      </div>
    </footer>
  );
}

export default footer;
