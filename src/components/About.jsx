function About() {
  return (
    <section
      id="about"
      style={{
        padding: "80px 10%",
        background: "#f8fafc",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "40px",
          marginBottom: "50px",
          color: "#0f172a",
        }}
      >
        About Me
      </h2>

      <div
        style={{
          maxWidth: "1000px",
          margin: "auto",
          background: "white",
          padding: "40px",
          borderRadius: "15px",
          boxShadow: "0 10px 30px rgba(0,0,0,0.1)",
        }}
      >
        <h3
          style={{
            color: "#2563eb",
            marginBottom: "20px",
          }}
        >
          Java Full Stack Developer
        </h3>

        <p
          style={{
            lineHeight: "1.9",
            color: "#475569",
            fontSize: "17px",
            textAlign: "justify",
          }}
        >
          I am a passionate Java Full Stack Developer with hands-on experience
          in developing full-stack web applications using Java, Spring Boot,
          React.js, Node.js, Express.js, MongoDB, and MySQL.
        </p>

        <p
          style={{
            lineHeight: "1.9",
            color: "#475569",
            fontSize: "17px",
            textAlign: "justify",
            marginTop: "20px",
          }}
        >
          I enjoy designing responsive user interfaces, developing REST APIs,
          implementing secure authentication, and solving real-world business
          problems through software development. I continuously improve my
          technical skills by building practical projects and learning modern
          technologies.
        </p>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit,minmax(250px,1fr))",
            gap: "20px",
            marginTop: "40px",
          }}
        >
          <div
            style={{
              background: "#eff6ff",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <h4 style={{ color: "#1d4ed8" }}>🎓 Education</h4>

            <p>
              <strong>B.Tech</strong>
            </p>

            <p>Computer Science & Engineering</p>

            <p>Vignan Institute of Technology and Science</p>

            <p>Expected Graduation: 2028</p>

            <p>CGPA: 8.7 / 10</p>
          </div>

          <div
            style={{
              background: "#ecfeff",
              padding: "20px",
              borderRadius: "10px",
            }}
          >
            <h4 style={{ color: "#0891b2" }}>💼 Career Goal</h4>

            <p>
              Seeking an entry-level Java Full Stack Developer role where I can
              apply my technical knowledge, contribute to impactful projects,
              and grow as a software engineer.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

export default About;