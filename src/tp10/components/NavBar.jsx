import { NavLink, useNavigate } from "react-router-dom"
import logo from "../images/logo.png"
import { useSelector } from "react-redux";

export default function AppPage() {
 const cartItems = useSelector((state) => state.cart.items);
  const navigate = useNavigate();
const cartCount=cartItems.length
  const handleLogout = () => {
    alert("Déconnexion effectuée !");
    navigate("/login");
  };

  const styles = {
    navbar: {
      display: "flex",
      justifyContent: "space-between",
      alignItems: "center",
      padding: "10px 20px",
      backgroundColor: "#FFE4E1",
      borderBottom: "3px solid #8B4513",
      fontFamily: "Arial, sans-serif",
      height:"50px",
    },
    logoContainer: {
      display: "flex",
      alignItems: "center",
      textDecoration: "none",
    },
    logoImg: {
      width: "45px",
      height: "45px",
      marginRight: "10px",
      borderRadius: "50%",
      border: "2px solid #8B4513",
    },
    logoText: {
      color: "#8B4513",
      fontWeight: "bold",
      fontSize: "24px",
    },
    linksContainer: {
      display: "flex",
      gap: "15px",
      alignItems: "center",
    },
    link: {
      color: "#8B4513",
      textDecoration: "none",
      fontWeight: "bolder",
      fontSize:"15px",
      padding: "6px 20px",
      borderRadius: "4px",
      transition: "all 0.2s",
    },
    linkHover: {
        color: "#FF69B4",
        backgroundColor: "#fff0f5",
    },
    button: {
      backgroundColor: "#8B4513",
      color: "#FFE4E1",
      border: "none",
      fontSize:"15px",
      padding: "6px 18px",
      borderRadius: "4px",
      cursor: "pointer",
      fontWeight: "bold",
      transition: "all 0.2s",
      marginRight:"40px"
    },
    buttonHover: {
      backgroundColor: "#A0522D",
    },

  };

  return (
    <div>
  
      <nav style={styles.navbar}>
        <NavLink to="/" style={styles.logoContainer}>
          <img
            src={logo}
            alt="logo"
            style={styles.logoImg}
          />
          <span style={styles.logoText}>Modesty</span>
        </NavLink>

        <div style={styles.linksContainer}>
          <NavLink
            to="/about"
            style={({ isActive }) => ({
              ...styles.link,
              color: isActive ? "#8B4513" : "#8B4513",
            })}
          >
            About
          </NavLink>
          <NavLink to="/products" style={styles.link}>
            Products
          </NavLink>
          <NavLink to="/cart" style={styles.link}>
            Cart ({cartCount})
          </NavLink>
          <button
            onClick={handleLogout}
            style={styles.button}
            onMouseOver={(e) => (e.currentTarget.style.backgroundColor = "#A0522D")}
            onMouseOut={(e) => (e.currentTarget.style.backgroundColor = "#8B4513")}
          >
            Logout
          </button>
        </div>
      </nav>


    </div>
  );
}
