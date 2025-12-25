import React from 'react'
import {styles} from './styles'
import {AppTitle} from './constants'
const Header = () => {
  return (
   <>
       <div style={styles.header}>
            <h2>{AppTitle}</h2>
       </div>
   </>
  )
}

export default Header