import { useSelector, useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";
import { useState } from "react";

export default function Products() {
  const products = useSelector((state) => state.products.products);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const [category, setCategory] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const handleAddToCart = (product) => {
    dispatch({ type: "ADD_TO_CART", payload: product });
  };

  const filteredProducts = products.filter((p) => {
    const matchCategory = category ? p.category === category : true;
    const matchPrice = maxPrice ? p.price <= Number(maxPrice) : true;
    return matchCategory && matchPrice;
  });

  const categories = [...new Set(products.map((p) => p.category))];

  return (
    <div style={styles.page}>
    <div style={styles.container}>
      <div style={styles.header}>
        <h2 style={{ color: "#8B4513" }}>
          Products ({filteredProducts.length})
        </h2>
        <button
          style={styles.createButton}
          onClick={() => navigate("/addproduct")}
        >
          Create Product
        </button>
      </div>

      <div style={styles.filters}>
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          style={styles.input}
        >
          <option value="">All categories</option>
          {categories.map((cat, i) => (
            <option key={i} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Max price"
          value={maxPrice}
          onChange={(e) => setMaxPrice(e.target.value)}
          style={styles.input}
        />
      </div>

      <div style={styles.cardsContainer}>
        {filteredProducts.map((product) => (
          <div key={product.id} style={styles.card}>
            <img src={product.image} alt={product.name} style={styles.image} />
            <h3>{product.name}</h3>
            <p>{product.category}</p>
            <p>${product.price}</p>
            <div style={{ display: "flex", gap: "10px" }}>
              <button
                style={styles.button}
                onClick={() => handleAddToCart(product)}
              >
                Add to Cart
              </button>
              <button
                style={{ ...styles.button, backgroundColor: "#A0522D" }}
                onClick={() => navigate(`/products/${product.id}`)}
              >
                Details
              </button>
            </div>
          </div>
        ))}
      </div>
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
  container: { width: "500px", 
    margin: "30px auto" },
  header: {
    display: "flex",
    justifyContent: "space-between",
    marginBottom: "15px",
    alignItems:"center"
  },
  filters: {
    display: "flex",
    gap: "10px",
    marginBottom: "20px",
  },
  input: {
    padding: "8px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },
 createButton: {
  padding: "8px 7px", 
  fontSize: "13px",  
  borderRadius: "4px",
  border: "none",
  backgroundColor: "#8B4513",
  color: "#fff",
  cursor: "pointer",
},

  cardsContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))",
    gap: "20px",
  },
  card: {
    padding: "15px",
    backgroundColor: "#fff0f5",
    borderRadius: "10px",
    textAlign: "center",
  },
  image: {
    width: "100%",
    height: "150px",
    objectFit: "cover",
    borderRadius: "8px",
  },
  button: {
    padding: "4px 8px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#8B4513",
    color: "#fff",
    cursor: "pointer",
  },
};
