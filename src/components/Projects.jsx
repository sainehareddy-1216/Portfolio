function Projects() {
  const projects = [
    {
      title: "🚀 LeadFlow CRM",
      description:
        "A full-stack Client Lead Management System built using the MERN stack. It allows businesses to manage leads, update lead status, add follow-up notes, search leads, and securely store client information.",

      tech: [
        "React.js",
        "Node.js",
        "Express.js",
        "MongoDB",
        "REST API",
        "Axios",
      ],

      features: [
        "Add New Leads",
        "Update Lead Status",
        "Delete Leads",
        "Follow-up Notes",
        "Search Leads",
        "Responsive Dashboard",
      ],

      github: "https://github.com/sainehareddy-1216/FUTURE_FS_02.git",
    },

    {
      title: "🍽 Jaish Authentic Kitchen",
      description:
        "A responsive restaurant website showcasing menu items, restaurant information, and an attractive user interface designed for a modern dining experience.",

      tech: [
        "HTML",
        "CSS",
        "JavaScript",
        "React.js",
      ],

      features: [
        "Responsive Design",
        "Modern UI",
        "Restaurant Menu",
        "About Section",
        "Contact Section",
        "Smooth Navigation",
      ],

      github: "https://github.com/sainehareddy-1216/FUTURE_FS_03.git",
      demo: "https://sainehareddy-1216.github.io/FUTURE_FS_03/",
    },
  ];

  return (
    <section
      id="projects"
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
        Projects
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(420px,1fr))",
          gap: "35px",
        }}
      >
        {projects.map((project, index) => (
          <div
            key={index}
            style={{
              background: "white",
              borderRadius: "18px",
              padding: "30px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
            }}
          >
            <h2
              style={{
                color: "#2563eb",
                marginBottom: "15px",
              }}
            >
              {project.title}
            </h2>

            <p
              style={{
                lineHeight: "1.8",
                color: "#475569",
              }}
            >
              {project.description}
            </p>

            <h4 style={{ marginTop: "20px" }}>Technologies Used</h4>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
                marginBottom: "20px",
              }}
            >
              {project.tech.map((tech, i) => (
                <span
                  key={i}
                  style={{
                    background: "#2563eb",
                    color: "white",
                    padding: "6px 12px",
                    borderRadius: "20px",
                    fontSize: "13px",
                  }}
                >
                  {tech}
                </span>
              ))}
            </div>

            <h4>Key Features</h4>

            <ul
              style={{
                color: "#475569",
                lineHeight: "1.8",
              }}
            >
              {project.features.map((feature, i) => (
                <li key={i}>{feature}</li>
              ))}
            </ul>

            <div
              style={{
                marginTop: "25px",
                display: "flex",
                gap: "15px",
              }}
            >
              <a
                href={project.github}
                target="_blank"
                rel="noreferrer"
              >
                <button
                  style={{
                    padding: "12px 22px",
                    background: "#2563eb",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  GitHub
                </button>
              </a>

              <a
                href={project.demo}
                target="_blank"
                rel="noreferrer"
              >
                <button
                  style={{
                    padding: "12px 22px",
                    background: "#0f172a",
                    color: "white",
                    border: "none",
                    borderRadius: "8px",
                    cursor: "pointer",
                  }}
                >
                  Live Demo
                </button>
              </a>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Projects;