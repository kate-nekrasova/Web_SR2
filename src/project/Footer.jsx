export default function Footer() {
  return (
    <footer className="footer">

      <div className="footer_top">
        <img src="/img/logo.jpg" alt="logo" />
      </div>

      <div className="footer_bottom">

        <div className="footer_section">
          <h4>Company</h4>
          <a href="#">About us</a>
          <a href="#">Careers</a>
        </div>

        <div className="footer_section">
          <h4>Help</h4>
          <a href="#">Support</a>
          <a href="#">Contact</a>
        </div>

        <div className="footer_section">
          <h4>Social</h4>
          <div className="social_icons">
            <img src="/img/fb.png" alt="" />
            <img src="/img/ig.png" alt="" />
          </div>
        </div>

      </div>

      <div className="footer_bottom_bar">
        © 2025 Mixlab • <a href="#">Privacy Policy</a>
      </div>

    </footer>
  );
}
