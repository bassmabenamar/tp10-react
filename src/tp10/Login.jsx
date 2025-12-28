import { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useNavigate, Link } from "react-router-dom";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const users = useSelector((state) => state.auth.users);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();

    const user = users.find(
      (u) => u.username === username && u.password === password
    );

    if (user) {
      dispatch({ type: "LOGIN", payload: user });
      navigate("/");
    } else {
      setError("Login ou mot de passe n’est pas valide");
    }
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>Welcome to Medesty</h2>

        {error && <p style={styles.error}>{error}</p>}

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            type="text"
            placeholder="Username"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            style={styles.input}
            required
          />

          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            style={styles.input}
            required
          />

          <button type="submit" style={styles.button}>
            Login
          </button>
        </form>

        <p style={styles.linkText}>
          <Link to="/register" style={styles.link}>
            Not registered yet? Sign up now!
          </Link>
        </p>
      </div>
    </div>
  );
}


const styles = {
  page: {
    minHeight: "90vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #FFE4E1, #f8d2d6ff)",
    fontFamily: "'Segoe UI', Tahoma, sans-serif",
  },

  container: {
    width: "90%",
    maxWidth: "320px",
    background: "#fff",
    padding: "20px 25px",
    borderRadius: "10px",
    boxShadow: "0 6px 15px rgba(139, 69, 19, 0.2)",
    textAlign: "center",
  },

  title: {
    marginBottom: "20px",
    color: "#8B4513",
    fontSize: "20px",
    fontWeight: "600",
  },

  form: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },

  input: {
    padding: "8px",
    borderRadius: "6px",
    border: "1.5px solid #F2B5C4",
    fontSize: "13px",
    outline: "none",
  },

  button: {
    padding: "8px",
    background: "linear-gradient(135deg, #E8A1B0, #D16C8A)",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "600",
    fontSize: "14px",
    boxShadow: "0 4px 10px rgba(209, 108, 138, 0.3)",
  },

  linkText: {
    marginTop: "10px",
    fontSize: "12px",
    color: "#6b4a2d",
  },

  link: {
    color: "#8B4513",
    textDecoration: "none",
    fontWeight: "600",
  },
};
