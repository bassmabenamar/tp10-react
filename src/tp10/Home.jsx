export default function Home() {
  const styles = {
container: {
  maxWidth: "800px",
  margin: "50px auto",
  padding: "30px",
  backgroundColor: "#FFE4E1",
  // border: "1px solid #8B4513",
  boxShadow: "4px 4px 15px rgba(139, 69, 19, 0.5)", 
  fontFamily: "Arial, sans-serif",
  color: "#4B2E2E",
  borderRadius: "12px", 
},
    heading: {
      fontSize: "28px",
      fontWeight: "bold",
      color: "#8B4513",
      marginBottom: "15px",
    },
    
    page: {
    minHeight: "90vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    background: "linear-gradient(135deg, #FFE4E1, #f8d2d6ff)",
    fontFamily: "'Segoe UI', Tahoma, sans-serif",
  },

  };

  return (
    
    <div style={styles.page}>
    <div style={styles.container}>
      <h2 style={styles.heading}>Welcome to Medesty!</h2>
     
    </div>
    </div>
  );
}
