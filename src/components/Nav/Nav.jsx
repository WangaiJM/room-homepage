import Logo from "../../assets/images/logo.svg";
import CloseMenu from "../../assets/images/icon-close.svg";
import OpenMenu from "../../assets/images/icon-hamburger.svg";
import "./nav.scss";

const Nav = () => {
  return (
    <nav>
      <h1>
        <a href="/">
          <img src={Logo} alt="Room Company Logo Icon" />
        </a>
      </h1>
      <ul className="nav-list">
        <li className="list-item">
          <a href="#!">home</a>
        </li>
        <li className="list-item">
          <a href="#!">shop</a>
        </li>
        <li className="list-item">
          <a href="#!">about</a>
        </li>
        <li className="list-item">
          <a href="#!">contact</a>
        </li>
      </ul>
      <button>
        <a href="#!">
          <img src={OpenMenu} alt="" />
        </a>
        <a href="#!">
          <img src={CloseMenu} alt="" />
        </a>
      </button>
    </nav>
  );
};
export default Nav;
