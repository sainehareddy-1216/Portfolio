import { FaGithub, FaLinkedin } from "react-icons/fa";

function Hero() {
  return (
    <section
      id="home"
      style={{
        minHeight: "90vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "linear-gradient(135deg,#0f172a,#1e293b)",
        color: "white",
        textAlign: "center",
        padding: "40px 20px",
      }}
    >
      <div>
        <h3
          style={{
            color: "#38bdf8",
            letterSpacing: "2px",
            marginBottom: "10px",
          }}
        >
          HELLO, I'M
        </h3>

        <h1
          style={{
            fontSize: "60px",
            margin: "0",
          }}
        >
          Sai Neha Reddy Thupally
        </h1>

        <h2
          style={{
            color: "#94a3b8",
            marginTop: "20px",
          }}
        >
          Java Full Stack Developer
        </h2>

        <p
          style={{
            maxWidth: "700px",
            margin: "30px auto",
            lineHeight: "1.8",
            fontSize: "18px",
          }}
        >
          Java Full Stack Developer with hands-on experience in building
          full-stack web applications using Java, Spring Boot, React.js,
          Node.js, Express.js, MongoDB, and MySQL. Passionate about creating
          scalable applications and continuously learning modern technologies.
        </p>

        <div
          style={{
            display: "flex",
            justifyContent: "center",
            gap: "20px",
            flexWrap: "wrap",
          }}
        >
          <a href="#projects">
            <button
              style={{
                padding: "15px 30px",
                border: "none",
                borderRadius: "8px",
                background: "#38bdf8",
                color: "white",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              View Projects
            </button>
          </a>

          <a href="#contact">
            <button
              style={{
                padding: "15px 30px",
                border: "2px solid white",
                borderRadius: "8px",
                background: "transparent",
                color: "white",
                cursor: "pointer",
                fontWeight: "bold",
              }}
            >
              Contact Me
            </button>
          </a>
        </div>

        <div
          style={{
            marginTop: "35px",
            display: "flex",
            justifyContent: "center",
            gap: "25px",
          }}
        >
          <a
            href="https://github.com/sainehareddy-1216"
            target="_blank"
            rel="noreferrer"
            style={{ color: "white" }}
          >
            <FaGithub size={35} />
          </a>

          <a
            href="https://www.linkedin.com/in/sai-neha-reddy-thupally-094377326"
            target="_blank"
            rel="noreferrer"
            style={{ color: "white" }}
          >
            <FaLinkedin size={35} />
          </a>
        </div>
      </div>
    </section>
  );
}

export default Hero;