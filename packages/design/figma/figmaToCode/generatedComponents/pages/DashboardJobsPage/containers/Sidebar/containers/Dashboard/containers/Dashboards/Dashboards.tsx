import React from 'react'
import Box from '@useweb/ui/Box'

import Title from './containers/Title/Title'
import Container from './containers/Container/Container'

export default function Dashboards() {
  return (
    <Wrapper>
      <Title />
      <Container />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Dashboards'
      sx={{
        display: 'grid',
        width: '100%',
        height: '56px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '8px',
      }}
    >
      {children}
    </Box>
  )
}
