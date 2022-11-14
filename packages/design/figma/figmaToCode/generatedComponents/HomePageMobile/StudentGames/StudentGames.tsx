import React from 'react'
import Box from '@useweb/ui/Box'

import Content from './Content/Content'
import Button from './Button/Button'

export default function StudentGames() {
  return (
    <Wrapper>
      <Content />
      <Button />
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
        height: '770.01px',
        color: 'rgba(245, 245, 245, 1)',
        backgroundColor: 'rgba(245, 245, 245, 1)',
        gridAutoFlow: 'row',
        gridGap: '50px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingTop: '50px',
        paddingBottom: '50px',
      }}
    >
      {children}
    </Box>
  )
}
