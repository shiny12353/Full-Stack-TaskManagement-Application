import { useState, useEffect } from 'react'
import { styles } from './styles'

interface Task {
  taskname: string
  description: string
  status: string
  priority: string
}

const TaskList = () => {
  const [tasks, setTasks] = useState<Task[]>([])

  useEffect(() => {
    const fetchTasks = async () => {
      try {
        const response = await fetch('http://localhost:4000/tasks')
        const data: Task[] = await response.json()
        setTasks(data)
      } catch (error) {
        console.error('Error fetching tasks:', error)
      }
    }

    fetchTasks()
  }, [])

  return (
    <div style={styles.container}>
      <table style={styles.table}>
        <thead style={styles.thead}>
          <tr>
            <th style={styles.th}>SNO</th>
            <th style={styles.th}>Task Name</th>
            <th style={styles.th}>Description</th>
            <th style={styles.th}>Status</th>
            <th style={styles.th}>Priority</th>
          </tr>
        </thead>

        <tbody>
          {tasks.map((task, index) => (
            <tr key={index} style={styles.row}>
              <td style={styles.td}>{index + 1}</td>
              <td style={styles.td}>{task.taskname}</td>
              <td style={styles.td}>{task.description}</td>
              <td style={styles.td}>{task.status}</td>
              <td style={styles.td}>{task.priority}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

export default TaskList
