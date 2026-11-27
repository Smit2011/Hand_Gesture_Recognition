import React, { useEffect, useState } from "react";
import "./Navbar.css";
import { Link, NavLink } from "react-router-dom";
import logo from "../../assests/logo2.png";
import { RiMenu3Line, RiCloseLine } from "react-icons/ri";
import { useDispatch, useSelector } from "react-redux";
import { exitGuest, login, logout } from "../../redux/actions/authaction";

const linkClass = ({ isActive }) => `signlang_navlink${isActive ? " is-active" : ""}`;

const NavLinks = ({ loggedIn, onNavigate }) => (
  <>
    <NavLink to="/" end className={linkClass} onClick={onNavigate}>Home</NavLink>
    <NavLink to="/detect" className={linkClass} onClick={onNavigate}>Learn</NavLink>
    <NavLink to="/assistant" className={linkClass} onClick={onNavigate}>Assistant</NavLink>
    {loggedIn && (
      <NavLink to="/dashboard" className={linkClass} onClick={onNavigate}>Dashboard</NavLink>
    )}
  </>
);

const Navbar = ({ notifyMsg }) => {
  const [toggle, setToggle] = useState(false);

  const user = useSelector((state) => state.auth?.user);

  const { accessToken, error, loading, isGuest } = useSelector((state) => state.auth);

  const dispatch = useDispatch();

  useEffect(() => {
    if (accessToken && user) {
      notifyMsg(
        "success",
        `Welcome! ${user?.name}, You Logged in Successfully`
      );
    }
  }, [accessToken, user, notifyMsg]);

  useEffect(() => {
    if (error) {
      notifyMsg("error", error);
    }
  }, [error, notifyMsg]);

  const handleLogin = () => {
    dispatch(login());
  };

  const handleLogout = () => {
    dispatch(logout());
    notifyMsg("success", "Logged Out Successfully !");
  };

  const authArea = accessToken ? (
    <>
      {user?.photoURL && <img className="signlang_avatar" src={user.photoURL} alt="user-icon" />}
      <button type="button" className="btn btn--sm" onClick={handleLogout}>
        Logout
      </button>
    </>
  ) : (
    <>
      {isGuest && (
        <button
          type="button"
          className="signlang_guest-pill"
          onClick={() => dispatch(exitGuest())}
          title="Exit guest mode"
        >
          Guest ✕
        </button>
      )}
      <button type="button" className="btn btn--primary btn--sm" onClick={handleLogin} disabled={loading}>
        {loading ? "Logging in..." : "Login"}
      </button>
    </>
  );

  return (
    <header className="signlang_navbar">
      <nav className="signlang_navbar-inner container" aria-label="Main">
        <Link to="/" className="signlang_brand" aria-label="SignAssist — home">
          <img className="logo" src={logo} alt="" />
          <span className="signlang_brand-text">
            <span>Sign<span className="gradient__text">Assist</span></span>
            <small>Sign language assistant</small>
          </span>
        </Link>

        <div className="signlang_navlinks_container">
          <NavLinks loggedIn={Boolean(accessToken)} />
        </div>

        <div className="signlang_auth-data">{authArea}</div>

        <button
          type="button"
          className="signlang__navbar-toggle"
          onClick={() => setToggle((t) => !t)}
          aria-label={toggle ? "Close menu" : "Open menu"}
          aria-expanded={toggle}
        >
          {toggle ? <RiCloseLine size={24} /> : <RiMenu3Line size={24} />}
        </button>
      </nav>

      {toggle && (
        <div className="signlang__navbar-menu_container scale-up-center">
          <div className="signlang__navbar-menu_container-links">
            <NavLinks loggedIn={Boolean(accessToken)} onNavigate={() => setToggle(false)} />
          </div>
          <div className="signlang__navbar-menu_container-links-authdata">{authArea}</div>
        </div>
      )}
    </header>
  );
};

export default Navbar;
