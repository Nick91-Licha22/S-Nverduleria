
import CartWidget from "./cartwidget";
import logo from "../assets/logoverduleria.png";

export default function NavBar() {
  return (
    <nav className="navbar">
      <div className="logo-container">
        <img src={logo} alt="S&N Verduleria" className="logo" />
        <span className="store-name">S&N Verduleria</span>
      </div>
      <ul className="nav-links">
        <li><a href="frutas">Frutas</a></li>
        <li><a href="verduras">Verduras</a></li>
        <li><a href="ofertas">Ofertas</a></li>
        <li><a href="contacto">Contacto</a></li>
      </ul>
      <CartWidget />
    </nav>
  );
}