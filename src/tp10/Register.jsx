import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function Register() {
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    username: "",
    email: "",
    password: "",
    confirm: "",
  });

  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (form.password !== form.confirm) {
      alert("Passwords do not match!");
      return;
    }

    const newUser = {
      nom: form.lastName,
      prenom: form.firstName,
      username: form.username,
      email: form.email,
      password: form.password,
    };

    dispatch({ type: "REGISTER", payload: newUser });
    navigate("/login");
  };

  return (
    <div style={styles.page}>
      <div style={styles.container}>
        <h2 style={styles.title}>Create your Medesty account</h2>

        <form onSubmit={handleSubmit} style={styles.form}>
          <input
            name="firstName"
            placeholder="First Name"
            value={form.firstName}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            name="lastName"
            placeholder="Last Name"
            value={form.lastName}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            name="username"
            placeholder="Username"
            value={form.username}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            name="email"
            type="email"
            placeholder="Email"
            value={form.email}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            name="password"
            type="password"
            placeholder="Password"
            value={form.password}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <input
            name="confirm"
            type="password"
            placeholder="Confirm Password"
            value={form.confirm}
            onChange={handleChange}
            style={styles.input}
            required
          />

          <button type="submit" style={styles.button}>
            Sign Up
          </button>
        </form>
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
    background: "linear-gradient(135deg, #FFE4E1, #FADADD)",
    fontFamily: "'Segoe UI', Tahoma, sans-serif",
  },

  container: {
    width: "90%",
    maxWidth: "320px",
    background: "#fff",
    padding: "20px 15px",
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
