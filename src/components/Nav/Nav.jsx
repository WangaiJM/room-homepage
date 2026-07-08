import { useState } from "react";

import Logo from "../../assets/images/logo.svg";
import CloseMenu from "../../assets/images/icon-close.svg";
import OpenMenu from "../../assets/images/icon-hamburger.svg";
import "./nav.scss";

const Nav = () => {
  const [open, setOpen] = useState(false);
  return (
    <header>
      <button
        className="btn hambuger"
        onClick={() => setOpen(true)}
        aria-label="Open navigation menu"
        aria-expanded={open}
        aria-controls="main-navigation"
      >
        <img src={OpenMenu} alt="" />
      </button>
      <h1 className="logo">
        <a href="/">
          <img src={Logo} alt="Room Company Logo Icon" />
        </a>
      </h1>

      <nav className={open ? `nav active` : `nav`} id="main-navigation">
        <button
          className="btn btn-close"
          onClick={() => setOpen(false)}
          aria-label="Close navigation menu"
        >
          <img src={CloseMenu} alt="" />
        </button>
        <ul className="nav-list">
          <li className="nav-list__item">
            <a href="#!">home</a>
          </li>
          <li className="nav-list__item">
            <a href="#!">shop</a>
          </li>
          <li className="nav-list__item">
            <a href="#!">about</a>
          </li>
          <li className="nav-list__item">
            <a href="#!">contact</a>
          </li>
        </ul>
      </nav>
    </header>
  );
};
export default Nav;
