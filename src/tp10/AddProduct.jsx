import { useState } from "react";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

export default function AddProduct() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [category, setCategory] = useState("");
  const [price, setPrice] = useState("");
  const [image, setImage] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!name || !category || !price || !image) return alert("Fill all fields!");

const imageUrl=URL.createObjectURL(image);
    const newProduct = {
      id: Date.now(), 
      name,
      category,
      price: parseFloat(price),
      image: imageUrl,
    };

    dispatch({ type: "ADD_PRODUCT", payload: newProduct });
    navigate("/products"); 
  };

  return (
    <div style={styles.container}>
      <h2 style={styles.heading}>Create New Product</h2>
      <form onSubmit={handleSubmit} style={styles.form}>
        <input
          type="text"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          style={styles.input}
        />
        <input
          type="text"
          placeholder="Category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={styles.input}
        />
        <input
          type="number"
          placeholder="Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          style={styles.input}
        />
        <input
          type="file"
          accept="image/*"
          onChange={(e) => setImage(e.target.files[0])}
          style={styles.input}
        />

        <div style={{ display: "flex", gap: "10px", marginTop: "10px" }}>
          <button type="submit" style={styles.button}>
            Add Product
          </button>
          <button
            type="button"
            style={{ ...styles.button, backgroundColor: "#A0522D" }}
            onClick={() => navigate("/products")}
          >
            Back
          </button>
        </div>
      </form>
    </div>
  );
}

const styles = {
  container: {
    maxWidth: "600px",
    margin: "50px auto",
    padding: "20px",
    backgroundColor: "#FFE4E1",
    borderRadius: "10px",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },
  heading: { color: "#8B4513", textAlign: "center", marginBottom: "20px" },
  form: { display: "flex", flexDirection: "column", gap: "10px" },
  input: { padding: "8px", borderRadius: "5px", border: "1px solid #ccc" },
  button: {
    padding: "8px 15px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#8B4513",
    color: "#fff",
    cursor: "pointer",
  },
};
