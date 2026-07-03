import resume from "../assets/resume.pdf";
import { FaDownload, FaFileAlt } from "react-icons/fa";

function Resume() {
  return (
    <section
      id="resume"
      style={{
        padding: "80px 10%",
        background: "#0f172a",
        color: "white",
        textAlign: "center",
      }}
    >
      <h2
        style={{
          fontSize: "40px",
          marginBottom: "25px",
        }}
      >
        Resume
      </h2>

      <p
        style={{
          maxWidth: "700px",
          margin: "0 auto 40px",
          lineHeight: "1.8",
          color: "#cbd5e1",
          fontSize: "17px",
        }}
      >
        Download my latest resume to know more about my education,
        technical skills, projects, certifications, and experience in
        Java Full Stack Development.
      </p>

      <div
        style={{
          display: "flex",
          justifyContent: "center",
          gap: "20px",
          flexWrap: "wrap",
        }}
      >
        <a
          href={resume}
          target="_blank"
          rel="noreferrer"
          style={{ textDecoration: "none" }}
        >
          <button
            style={{
              padding: "15px 30px",
              border: "none",
              borderRadius: "8px",
              background: "#2563eb",
              color: "white",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "bold",
            }}
          >
            <FaFileAlt style={{ marginRight: "10px" }} />
            View Resume
          </button>
        </a>

        <a
          href={resume}
          download="Sai_Neha_Reddy_Resume.pdf"
          style={{ textDecoration: "none" }}
        >
          <button
            style={{
              padding: "15px 30px",
              border: "none",
              borderRadius: "8px",
              background: "#16a34a",
              color: "white",
              cursor: "pointer",
              fontSize: "16px",
              fontWeight: "bold",
            }}
          >
            <FaDownload style={{ marginRight: "10px" }} />
            Download Resume
          </button>
        </a>
      </div>

      <div
        style={{
          marginTop: "50px",
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
          gap: "20px",
          maxWidth: "900px",
          marginInline: "auto",
        }}
      >
        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>Email</h3>
          <p>sainehak1016@gmail.com</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>Phone</h3>
          <p>+91 7661002767</p>
        </div>

        <div
          style={{
            background: "#1e293b",
            padding: "20px",
            borderRadius: "10px",
          }}
        >
          <h3>Location</h3>
          <p>Hyderabad, Telangana, India</p>
        </div>
      </div>
    </section>
  );
}

export default Resume;