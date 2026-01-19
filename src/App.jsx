import { useState } from "react";
import { CreateProject } from "./componenet/createprojct";
import { DisplayProjects } from "./componenet/displayproject";

function App() {
  const [project, setProjet] = useState([]);

  function addProject(newProject) {
    setProjet([...project, newProject]);
  }
  return (
    <>
      <h1>personal project showcase app</h1>
      <CreateProject addProject={addProject} />
      <DisplayProjects projects={project} />
    </>
  );
}

export default App;
