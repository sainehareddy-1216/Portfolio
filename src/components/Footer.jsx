import { FaGithub, FaLinkedin, FaEnvelope } from "react-icons/fa";

function Footer() {
  return (
    <footer
      style={{
        background: "#020617",
        color: "white",
        textAlign: "center",
        padding: "40px 20px",
      }}
    >
      <h2
        style={{
          marginBottom: "10px",
        }}
      >
        Sai Neha Reddy Thupally
      </h2>

      <p
        style={{
          color: "#cbd5e1",
          marginBottom: "25px",
        }}
      >
        Java Full Stack Developer
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "25px",
          marginBottom: "25px",
        }}
      >
        <a
          href="https://github.com/sainehareddy-1216"
          target="_blank"
          rel="noreferrer"
          style={{ color: "white" }}
        >
          <FaGithub size={28} />
        </a>

        <a
          href="https://www.linkedin.com/in/sai-neha-reddy-thupally-094377326"
          target="_blank"
          rel="noreferrer"
          style={{ color: "white" }}
        >
          <FaLinkedin size={28} />
        </a>

        <a
          href="mailto:sainehak1016@gmail.com"
          style={{ color: "white" }}
        >
          <FaEnvelope size={28} />
        </a>
      </div>

      <hr
        style={{
          border: "1px solid #1e293b",
          marginBottom: "20px",
        }}
      />

      <p
        style={{
          color: "#94a3b8",
          fontSize: "15px",
        }}
      >
        © {new Date().getFullYear()} Sai Neha Reddy Thupally. All Rights Reserved.
      </p>

      <p
        style={{
          color: "#64748b",
          marginTop: "10px",
          fontSize: "14px",
        }}
      >
        Built with ❤️ using React.js
      </p>
    </footer>
  );
}

export default Footer;