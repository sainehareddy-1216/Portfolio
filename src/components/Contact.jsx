import { FaEnvelope, FaPhone, FaGithub, FaLinkedin } from "react-icons/fa";

function Contact() {
  return (
    <section id="contact" style={{ padding: "80px 10%", background: "#f8fafc" }}>
      <h2 style={{ textAlign: "center", fontSize: "40px", marginBottom: "50px" }}>
        Contact Me
      </h2>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(350px,1fr))", gap: "40px" }}>
        
        {/* INFO */}
        <div style={{ background: "white", padding: "30px", borderRadius: "15px" }}>
          <h3 style={{ color: "#2563eb", marginBottom: "20px" }}>
            Get In Touch
          </h3>

          <p>
            I'm currently open for internships and job opportunities.
          </p>

          <p><FaEnvelope /> sainehak1016@gmail.com</p>
          <p><FaPhone /> +91 7661002767</p>

          <p>
            <FaLinkedin />{" "}
            <a href="https://www.linkedin.com/in/sai-neha-reddy-thupally-094377326" target="_blank">
              LinkedIn
            </a>
          </p>

          <p>
            <FaGithub />{" "}
            <a href="https://github.com/sainehareddy-1216" target="_blank">
              GitHub
            </a>
          </p>
        </div>

        {/* SIMPLE FORM (no backend) */}
        <div style={{ background: "white", padding: "30px", borderRadius: "15px" }}>
          <h3 style={{ color: "#2563eb" }}>Send Message</h3>

          <form>
            <input placeholder="Name" style={inputStyle} />
            <input placeholder="Email" style={inputStyle} />
            <input placeholder="Subject" style={inputStyle} />
            <textarea placeholder="Message" rows="5" style={inputStyle}></textarea>

            <button type="button" style={buttonStyle}>
              Send Message
            </button>
          </form>

          <p style={{ marginTop: "10px", color: "gray" }}>
            (Form is for UI only)
          </p>
        </div>
      </div>
    </section>
  );
}

const inputStyle = {
  width: "100%",
  padding: "12px",
  margin: "10px 0",
  border: "1px solid #ccc",
  borderRadius: "5px"
};

const buttonStyle = {
  width: "100%",
  padding: "12px",
  background: "#2563eb",
  color: "white",
  border: "none",
  cursor: "pointer",
};

export default Contact;