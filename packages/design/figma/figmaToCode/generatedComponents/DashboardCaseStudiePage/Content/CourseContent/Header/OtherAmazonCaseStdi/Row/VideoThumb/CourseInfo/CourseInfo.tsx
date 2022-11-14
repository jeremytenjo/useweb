import React from 'react'
import Box from '@useweb/ui/Box'

import Lessons from './Lessons/Lessons'
import Length from './Length/Length'
import Difficulty from './Difficulty/Difficulty'

export default function CourseInfo() {
  return (
    <Wrapper>
      <Lessons />
      <Length />
      <Difficulty />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CourseInfo'
      sx={{
        display: 'grid',
        width: '100%',
        height: '37px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
        paddingLeft: '10px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '10px',
      }}
    >
      {children}
    </Box>
  )
}
