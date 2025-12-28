export default function About() {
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
      textAlign: "center",
    },
    paragraph: {
      fontSize: "16px",
      lineHeight: "1.6",
      color: "#333",
      textAlign: "justify",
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
      <h2 style={styles.heading}>About Medesty</h2>
      <p style={styles.paragraph}>
        Medesty is your go-to online store for stylish and modest clothing. Our collection offers a
        variety of high-quality apparel that combines elegance, comfort, and contemporary fashion,
        designed specifically for those who prefer modest attire. Whether you're shopping for everyday
        outfits or special occasions, Medesty makes it easy to find clothes that reflect your style
        while keeping your values in mind. Explore our products, add your favorites to the cart, and
        enjoy a seamless shopping experience.
      </p>
    </div>
    </div>
  );
  
}
