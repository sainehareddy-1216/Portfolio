function Skills() {
  const skillCategories = [
    {
      title: "Programming Languages",
      skills: ["Java", "JavaScript", "SQL", "C"],
    },
    {
      title: "Frontend",
      skills: ["HTML5", "CSS3", "React.js", "Responsive Design"],
    },
    {
      title: "Backend",
      skills: ["Spring Boot", "Node.js", "Express.js", "REST APIs"],
    },
    {
      title: "Database",
      skills: ["MySQL", "MongoDB"],
    },
    {
      title: "Tools & Technologies",
      skills: ["Git", "GitHub", "VS Code", "Postman"],
    },
    {
      title: "Other Skills",
      skills: [
        "JWT Authentication",
        "CRUD Operations",
        "Object-Oriented Programming",
        "Problem Solving",
      ],
    },
  ];

  return (
    <section
      id="skills"
      style={{
        padding: "80px 10%",
        background: "#0f172a",
        color: "white",
      }}
    >
      <h2
        style={{
          textAlign: "center",
          fontSize: "40px",
          marginBottom: "50px",
        }}
      >
        Technical Skills
      </h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit,minmax(320px,1fr))",
          gap: "30px",
        }}
      >
        {skillCategories.map((category, index) => (
          <div
            key={index}
            style={{
              background: "#1e293b",
              padding: "25px",
              borderRadius: "15px",
              boxShadow: "0 10px 25px rgba(0,0,0,0.25)",
            }}
          >
            <h3
              style={{
                color: "#38bdf8",
                marginBottom: "20px",
              }}
            >
              {category.title}
            </h3>

            <div
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "10px",
              }}
            >
              {category.skills.map((skill, i) => (
                <span
                  key={i}
                  style={{
                    background: "#2563eb",
                    padding: "8px 14px",
                    borderRadius: "20px",
                    fontSize: "14px",
                    fontWeight: "bold",
                  }}
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Skills;