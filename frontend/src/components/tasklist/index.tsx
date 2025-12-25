import React from 'react'
import { tasks } from './constants'
import { styles } from './styles'

const TaskList = () => {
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
              <td style={styles.td}>{task.name}</td>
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
