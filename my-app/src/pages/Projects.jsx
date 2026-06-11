export default function Projects() {
  const projects = [
    { name: "Portfolio Website" },
    { name: "E-commerce App" },
    { name: "Blog Platform" },
    { name: "Chat App" },
    { name: "Dashboard UI" },
    { name: "Landing Page" }
  ];

  return (
    <div className="container">
      <h1>Loyihalar</h1>

      <div className="grid">
        {projects.map((p, i) => (
          <div className="card" key={i}>
            <h3>{p.name}</h3>
            <p>Zamonaviy UI va responsive dizayn.</p>

            <button>Live</button>
            <button className="outline">Code</button>
          </div>
        ))}
      </div>
    </div>
  );
}