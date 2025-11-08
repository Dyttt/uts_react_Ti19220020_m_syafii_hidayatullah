import { useSelector, useDispatch } from 'react-redux'
import { toggleTask, deleteTask } from './TaskSlice'

export default function TaskList() {
  const tasks = useSelector(state => state.tasks)
  const dispatch = useDispatch()

  return (
    <div className="task-list">
      {tasks.map(task => (
        <div key={task.id} className={`task ${task.completed ? 'done' : ''}`}>
          <h3>{task.title}</h3>
          <p>Kategori: {task.category}</p>
          <button onClick={() => dispatch(toggleTask(task.id))}>
            {task.completed ? 'Belum Selesai' : 'Selesai'}
          </button>
          <button onClick={() => dispatch(deleteTask(task.id))}>Hapus</button>
        </div>
      ))}
    </div>
  )
}
