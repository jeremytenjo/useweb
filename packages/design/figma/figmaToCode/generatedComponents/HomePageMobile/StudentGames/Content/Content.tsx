import React from 'react'
import Box from '@useweb/ui/Box'

import Title from './Title/Title'
import StudentGamesList from './StudentGamesList/StudentGamesList'

export default function Content() {
  return (
    <Wrapper>
      <Title />
      <StudentGamesList />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '328px',
        height: '584px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '50px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
