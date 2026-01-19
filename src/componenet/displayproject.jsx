import { useState } from "react";
import { ProjectCard } from "./projectcard";

export function DisplayProjects({ projects }) {
  const [query, setQuery] = useState("");

  const filteredData = projects.filter((item) =>
    item.title.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <div>
      <input
        type="text"
        placeholder="filter by name"
        value={query}
        onChange={(e) => setQuery(e.target.value)}
      />
      <div>
        {filteredData.map((i) => (
          <ProjectCard project={i} />
        ))}
      </div>
    </div>
  );
}
