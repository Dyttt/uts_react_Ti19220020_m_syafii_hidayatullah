import TaskForm from '../features/tasks/TaskForm'
import TaskList from '../features/tasks/TaskList'

export default function Home() {
  return (
    <div>
      <h1>Daftar Tugas</h1>
      <TaskForm />
      <TaskList />
    </div>
  )
}
