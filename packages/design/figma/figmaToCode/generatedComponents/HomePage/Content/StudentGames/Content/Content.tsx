import React from 'react'
import Box from '@useweb/ui/Box'

import Group239181 from './Group239181/Group239181'
import GamesList from './GamesList/GamesList'
import Button from './Button/Button'

export default function Content() {
  return (
    <Wrapper>
      <Group239181 />
      <GamesList />
      <Button />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '765px',
        height: '521.41px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
