import { useEffect, useState } from "react";

type Task = {
    id: number,
    title: string,
    description: string,
    deadline: string,
    status: string
}

type Props = {
    tasks: Task[];
}

export function ActiveTasks({ tasks }: Props) {
    const [start, setStart] = useState<number>(0);
    useEffect(() => {
        const interval = setInterval(() => {
            setStart(prev => {
                if (prev + 2 >= tasks.length) {
                    return 0;
                } else {
                    return prev + 2;
                }
            })
        }, 15000)
        return () => {
            clearInterval(interval);
        }
    }, [])

    return (
        <section className="app_section" id="tasks">
          <h1>Задачи</h1>
          <ul className="project_list">
            {tasks.slice(start, start + 2).map((item) =>
            <li className="project_card" key={item.id}>
                <h2>{item.title}</h2>
                <p>{item.description}</p>
                <div className="card_footer">
                    <p>Дедлайн: {item.deadline}</p>
                    <p>Статус: {item.status}</p>
                </div>
            </li>)}
          </ul>
        </section>
    )
}