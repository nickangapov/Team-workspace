type Project = {
    id: number,
    title: string,
    description: string,
    status: string
}

type Props = {
    projects: Project[];
}

export function Projekts({ projects }: Props) {
    return (
        <section className="app_section" id="projects">
          <h1>Проекты</h1>
          <ul className="project_list">
              {projects.map((item) =>
              <li className="project_card" key={item.id}>
                  <h2>{item.title}</h2>
                  <p>{item.description}</p>
                  <p>Статус: {item.status}</p>
              </li>)}
          </ul>
        </section>
    )
}