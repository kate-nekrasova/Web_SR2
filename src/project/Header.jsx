export default function Header() {
  return (
    <header className="header">

      <nav className="main_menu">
        <div className="main_menu_box"><a href="#">Veterinarians</a></div>
        <div className="main_menu_box"><a href="#">How it works</a></div>
        <div className="main_menu_box"><a href="#">About us</a></div>
        <div className="main_menu_box"><a href="#">Blog</a></div>
        <div className="main_menu_box"><a href="#">Shop</a></div>
      </nav>

      <div className="header_center">
        <div className="header_logo">
          <img src="/img/logo.jpg" alt="Mixlab Logo" />
        </div>
      </div>

      <div className="header_right">
        <div className="header_box2">Veterinarian login</div>
        <div className="header_box3">
          <a href="#" className="button1">Try Mixlab</a>
        </div>
      </div>

    </header>
  );
}
