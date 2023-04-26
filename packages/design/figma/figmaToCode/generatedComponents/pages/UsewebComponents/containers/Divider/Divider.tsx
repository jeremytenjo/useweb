import React from 'react'
import Box from '@useweb/ui/Box'
import Dividers from '@useweb/ui/Divider'

export type DividerProps = any

export default function Divider() {
  return (
    <Wrapper>
      <Dividers />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Divider'
      sx={{
        display: 'grid',
        alignContent: 'start',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        paddingLeft: '10px',
        paddingRight: '10px',
        paddingTop: '10px',
        paddingBottom: '10px',
      }}
    >
      {children}
    </Box>
  )
}
