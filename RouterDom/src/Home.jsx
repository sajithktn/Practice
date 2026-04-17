import { Link } from "react-router-dom";

function Home() {
  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Home Page</h1>
      <p>Welcome To My Website!</p>

      <div
        style={{
          display: "flex",
          gap: "16px",
          justifyContent: "center",
          marginTop: "30px",
        }}
      >
        <Link to="/about">
          <button style={btnStyle}>Go to About</button>
        </Link>

        <Link to="/contact">
          <button style={btnStyle}>Go to Contact</button>
        </Link>
      </div>
    </div>
  );
}

const btnStyle = {
  padding: "10px 24px",
  fontSize: "16px",
  backgroundColor: "#4f46e5",
  color: "white",
  border: "none",
  borderRadius: "8px",
  cursor: "pointer",
};

export default Home;
