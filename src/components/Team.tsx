import Avatar from '../assets/img/profile.png'

type TeamMember = {
    id: number,
    name: string,
    role: string
}

type Props = {
    team: TeamMember[];
}

export function Team({ team }: Props) {
    return (
        <section className="app_section" id='team'>
            <h1>Команда</h1>
            <ul className="team_list">
                {team.map((item) =>
                <li className='team_kard' key={item.id}>
                    <img src={Avatar} alt={item.name} width={100} />
                    <h2>{item.name}</h2>
                    <p>{item.role}</p>
                </li>)}
            </ul>
        </section>
    )
}