
import "./Header.css";

function Header() {
  return (
    <header className="header">
      <div className="header-container">

        {/* Logo */}
        <div className="logo">
          <img src="/images/icons/vibrent_logo.svg" alt="Logo" />
        </div>

        {/* Navigation */}
        <nav className="nav-menu">
          <a href="#home">Home</a>
          <a href="#About_us">About us</a>
          <div className="div_menu">
          <a href="#Women">Women</a>
          <div className="icons">
            <div className="line"></div>
            <img className="arrow" src="/images/icons/down_arrow.svg" alt="" />
            <div className="line"></div>
          </div>
          </div>

          <div className="div_menu">
          <a href="#Men">Men</a>
           <div className="icons">
            <div className="line"></div>
            <img className="arrow" src="/images/icons/down_arrow.svg" alt="" />
            <div className="line"></div>
          </div>
          </div>

          <div className="div_menu">
          <a href="#kids">Kids</a>
           <div className="icons">
            <div className="line"></div>
            <img className="arrow" src="/images/icons/down_arrow.svg" alt="" />
            <div className="line"></div>
          </div>
          </div>

          <a href="#Contact_Us">Contact Us</a>
        </nav>

        {/* Header Icons - UI Only */}
        <div className="header-icons">
          <img src="/images/icons/cil_search.svg" alt="Search" />
          <img src="/images/icons/heart.svg" alt="Wishlist" />
          <img src="/images/icons/cart.svg" alt="Cart" />
          <div className="account">
            <img  src="/images/icons/account_logo.svg" alt="Account" />
            <div className="account_name">Anne Doe</div>
          </div>
        </div>

      </div>
    </header>
  );
}

export default Header;
