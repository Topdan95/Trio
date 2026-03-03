import "./newsletter.css";

const newsletter = () => {
  return (
    <div className="newsletter-wrapper">
  <div className="newsletter-box">
    <h3 className="newsletter-title">Join Our Newsletter</h3>

    <div className="newsletter-right">
      <div className="newsletter-input-group">
        <input
          type="email"
          placeholder="Your email address"
        />
        <button>Subscribe</button>
      </div>
      <p className="newsletter-note">
        Will send you weekly update for your better tool management!
      </p>
    </div>
  </div>
</div>
  )
}

export default newsletter;

