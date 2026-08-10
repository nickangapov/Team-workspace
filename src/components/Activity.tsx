type Activity = {
    id: number,
    name: string,
    action: string,
    time: string
}

type Props = {
    activity: Activity[];
}

export function Activity({ activity }: Props) {
    return (
        <section className="app_section" id="activity">
            <h1>Текущие активности</h1>
            <ul className="activity_list">
                {activity.map((item) =>
                <li className="activity_kard" key={item.id}>
                    <p>{item.name} {item.action}</p>
                    <time>{item.time}</time>
                </li>)}
            </ul>
        </section>
    )
}