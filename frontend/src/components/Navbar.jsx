import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const nav = useNavigate();

  return (
    <nav style={{ padding: 10, borderBottom: "1px solid #ddd" }}>
      <Link to="/">Dashboard</Link>
      <span style={{ marginLeft: 20 }}>
        {user ? (
          <>
            {user.name} ({user.role})
            <button style={{ marginLeft: 10 }} onClick={() => { logout(); nav("/login"); }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link> | <Link to="/register">Register</Link>
          </>
        )}
      </span>
    </nav>
  );
}
import { Link, useNavigate } from "react-router-dom";
import { useContext } from "react";
import { AuthContext } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const nav = useNavigate();

  return (
    <nav style={{ padding: 10, borderBottom: "1px solid #ddd" }}>
      <Link to="/">Dashboard</Link>
      <span style={{ marginLeft: 20 }}>
        {user ? (
          <>
            {user.name} ({user.role})
            <button style={{ marginLeft: 10 }} onClick={() => { logout(); nav("/login"); }}>
              Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login">Login</Link> | <Link to="/register">Register</Link>
          </>
        )}
      </span>
    </nav>
  );
}
