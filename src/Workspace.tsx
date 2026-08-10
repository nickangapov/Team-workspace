import { ActiveTasks } from "./components/ActiveTasks";
import { Projekts } from "./components/Projekts"
import { Team } from "./components/Team";
import { Activity } from "./components/Activity";
import { tasks } from './data/tasks';
import { projects } from './data/projects';
import { team } from "./data/team";
import { activity } from "./data/activity";

export function Workspace() {
    return (
        <>
          <ActiveTasks tasks={tasks} />
          <Projekts projects={projects} />
          <Team team={team} />
          <Activity activity={activity} />
        </>
    )
}