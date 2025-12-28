import { useSelector, useDispatch } from "react-redux";

export default function Cart() {
  const { items} = useSelector((state) => state.cart);
  const dispatch = useDispatch();
  const removeItem = (id) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: id });
  };
  
  const increaseQty = (id) => {
    dispatch({ type: "INCREASE_QTY", payload: id });
  };
  
  const decreaseQty = (id) => {
    dispatch({ type: "DECREASE_QTY", payload: id });
  };
  const total=items.reduce((sum,item)=>sum+item.price*item.quantity,0)


 return (
  <div style={styles.page}>
    <div style={styles.container}>
      <h2 style={styles.heading}>Your Cart</h2>

      {items.length === 0 ? (
        <p>Your cart is empty.</p>
      ) : (
        <>
          {items.map((item) => (
            <div key={item.id} style={styles.item}>
              <img
                src={item.image}
                alt={item.name}
                style={styles.image}
              />

              <div style={styles.info}>
                <h4 style={styles.name}>{item.name}</h4>
                <p style={styles.price}>${item.price}</p>

                <div style={styles.qtyBox}>
                  <button
                    style={styles.qtyBtn}
                    onClick={() => decreaseQty(item.id)}
                    disabled={item.quantity === 1}
                  >
                    −
                  </button>

                  <span style={styles.qty}>{item.quantity}</span>

                  <button
                    style={styles.qtyBtn}
                    onClick={() => increaseQty(item.id)}
                  >
                    +
                  </button>
                </div>
              </div>

              <button
                style={styles.removeBtn}
                onClick={() => removeItem(item.id)}
              >
                ✕
              </button>
            </div>
          ))}

          <h3 style={styles.total}>
            Total: ${total.toFixed(2)}
          </h3>
        </>
      )}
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
    minWidth: "800px",
    margin: "40px auto",
    padding: "20px",
    backgroundColor: "#FFE4E1",
    borderRadius: "10px",
  },


  heading: { color: "#8B4513", marginBottom: "20px" },
  item: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    padding: "10px",
    backgroundColor: "#fff",
    borderRadius: "8px",
    marginBottom: "10px",
  },
  image: {
    width: "80px",
    height: "80px",
    objectFit: "cover",
    borderRadius: "8px",
  },
info: {
  flex: 1,
  display: "flex",
  flexDirection: "column",
  gap: "6px",
},

name: {
  margin: 0,
  color: "#4B2E2E",
},

price: {
  margin: 0,
  fontWeight: "bold",
},

qtyBox: {
  display: "flex",
  alignItems: "center",
  gap: "10px",
  marginTop: "6px",
},

qty: {
  minWidth: "24px",
  textAlign: "center",
  fontWeight: "bold",
},

qtyBtn: {
  width: "28px",
  height: "28px",
  borderRadius: "50%",
  border: "none",
  backgroundColor: "#8B4513",
  color: "#fff",
  fontSize: "16px",
  cursor: "pointer",
},

removeBtn: {
  backgroundColor: "transparent",
  color: "#8B4513",
  border: "none",
  fontSize: "22px",
  fontWeight:"bold",
  cursor: "pointer",
},

  total: {
    marginTop: "20px",
    color: "#4B2E2E",
    textAlign: "right",
  },
};
