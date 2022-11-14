import React from 'react'
import Box from '@useweb/ui/Box'

import Content from './Content/Content'
import StudentGames1 from './StudentGames/StudentGames'

export default function StudentGames() {
  return (
    <Wrapper>
      <Content />
      <StudentGames1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='StudentGames'
      sx={{
        display: 'grid',
        width: '360px',
        height: '1540.69px',
        color: 'rgba(248, 249, 250, 1)',
        backgroundColor: 'rgba(248, 249, 250, 1)',
        gridAutoFlow: 'row',
        gridGap: '50px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '102.69593048095703px',
        paddingRight: '102.69593048095703px',
        paddingTop: '50px',
        paddingBottom: '50px',
      }}
    >
      {children}
    </Box>
  )
}
