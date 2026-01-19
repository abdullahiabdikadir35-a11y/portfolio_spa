export function ProjectCard({ project: { title, description } }) {
  return (
    <div style={{ display: "flex" }}>
      <h3>x</h3>
      <div style={{ display: "flex", flexDirection: "column", marginLeft: 25 }}>
        <h1>{title}</h1>
        <p>{description}</p>
      </div>
    </div>
  );
}
