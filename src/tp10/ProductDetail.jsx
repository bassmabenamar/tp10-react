import { useParams, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const dispatch = useDispatch();

  const product = useSelector((state) =>
    state.products.products.find((p) => p.id === Number(id))
  );

  if (!product) {
    return (
      <div style={styles.container}>
        <h2>Product not found</h2>
        <button style={styles.button} onClick={() => navigate("/products")}>
          Back to Products
        </button>
      </div>
    );
  }

  const handleAddToCart = () => {
    dispatch({ type: "ADD_TO_CART", payload: product });
    alert("Product added to cart!");
  };

  return (
    <div style={styles.page}>
    <div style={styles.container}>
      <button style={styles.backBtn} onClick={() => navigate("/products")}>
        ← Back
      </button>

      <div style={styles.detailCard}>
        <img src={product.image} alt={product.name} style={styles.image} />
        <div style={styles.info}>
          <h2 style={styles.name}>{product.name}</h2>
          <p style={styles.category}>Category: {product.category}</p>
          <p style={styles.price}>Price: ${product.price}</p>
          <button style={styles.button} onClick={handleAddToCart}>
            Add to Cart
          </button>
        </div>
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
  container: {
    width: "600px",
    margin: "40px auto",
    padding: "20px",
    backgroundColor: "#FFE4E1",
    borderRadius: "10px",
    fontFamily: "'Segoe UI', Tahoma, sans-serif",
  },
  detailCard: {
    display: "flex",
    gap: "20px",
    alignItems: "center",
  },
  image: {
    width: "250px",
    height: "250px",
    objectFit: "cover",
    borderRadius: "10px",
  },
  info: {
    display: "flex",
    flexDirection: "column",
    gap: "10px",
  },
  name: { margin: 0, fontSize: "24px", color: "#4B2E2E" },
  category: { margin: 0, fontSize: "16px", color: "#8B4513" },
  price: { margin: 0, fontWeight: "bold", fontSize: "18px" },
  button: {
    padding: "8px 15px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#8B4513",
    color: "#fff",
    cursor: "pointer",
    marginTop: "10px",
    width: "150px",
  },
  backBtn: {
    padding: "6px 12px",
    borderRadius: "5px",
    border: "none",
    backgroundColor: "#A0522D",
    color: "#fff",
    cursor: "pointer",
    marginBottom: "20px",
  },
};
