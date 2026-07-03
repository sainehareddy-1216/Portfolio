import { FaGithub, FaLinkedin } from "react-icons/fa";

function Navbar() {
  return (
    <nav
      style={{
        background: "#0f172a",
        color: "white",
        padding: "18px 50px",
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
        position: "sticky",
        top: "0",
        zIndex: "1000",
      }}
    >
      <h2 style={{ margin: 0 }}>Sai Neha Reddy</h2>

      <div
        style={{
          display: "flex",
          gap: "25px",
          alignItems: "center",
        }}
      >
        <a href="#home" style={linkStyle}>Home</a>
        <a href="#about" style={linkStyle}>About</a>
        <a href="#skills" style={linkStyle}>Skills</a>
        <a href="#projects" style={linkStyle}>Projects</a>
        <a href="#resume" style={linkStyle}>Resume</a>
        <a href="#contact" style={linkStyle}>Contact</a>

        <a
          href="https://github.com/sainehareddy-1216"
          target="_blank"
          rel="noreferrer"
          style={{ color: "white" }}
        >
          <FaGithub size={22} />
        </a>

        <a
          href="https://www.linkedin.com/in/sai-neha-reddy-thupally-094377326"
          target="_blank"
          rel="noreferrer"
          style={{ color: "white" }}
        >
          <FaLinkedin size={22} />
        </a>
      </div>
    </nav>
  );
}

const linkStyle = {
  color: "white",
  textDecoration: "none",
  fontWeight: "bold",
};

export default Navbar;