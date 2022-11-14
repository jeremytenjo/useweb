import React from 'react'
import Box from '@useweb/ui/Box'

import Content from './Content/Content'

export default function Frame239204() {
  return (
    <Wrapper>
      <Content />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239204'
      sx={{
        display: 'grid',
        width: '1929px',
        height: '814px',
        color: 'rgba(245, 245, 245, 1)',
        backgroundColor: 'rgba(245, 245, 245, 1)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '625px',
        paddingRight: '625px',
        paddingTop: '90px',
        paddingBottom: '90px',
      }}
    >
      {children}
    </Box>
  )
}
