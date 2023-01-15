import React from 'react'
import Box from '@useweb/ui/Box'

export type AboutPageProps = any

export default function AboutPage() {
  return <Wrapper>sdfsdf</Wrapper>
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='AboutPage'
      sx={{
        display: 'grid',
        alignContent: 'start',
        backgroundColor: 'rgba(248, 249, 250, 1)',
        gridAutoFlow: 'row',
        gridGap: '191px',
        justifyItems: 'center',
      }}
    >
      {children}
    </Box>
  )
}
