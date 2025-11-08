import { useState } from 'react'
import { useDispatch } from 'react-redux'
import { addTask } from './TaskSlice'

export default function TaskForm() {
  const [title, setTitle] = useState('')
  const [category, setCategory] = useState('')
  const dispatch = useDispatch()

  const handleSubmit = e => {
    e.preventDefault()
    if (title.trim()) {
      dispatch(addTask({ title, category }))
      setTitle('')
      setCategory('')
    }
  }

  return (
    <form onSubmit={handleSubmit} className="form">
      <input
        value={title}
        onChange={e => setTitle(e.target.value)}
        placeholder="Tambahkan tugas..."
      />
      <input
        value={category}
        onChange={e => setCategory(e.target.value)}
        placeholder="Kategori (Kerja, Pribadi, dll)"
      />
      <button type="submit">Tambah</button>
    </form>
  )
}
