import React from 'react'
import Box from '@useweb/ui/Box'

import Content from './Content/Content'
import Answers from './Answers/Answers'

export default function HowItWorks() {
  return (
    <Wrapper>
      <Content />
      <Answers />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='HowItWorks'
      sx={{
        display: 'grid',
        width: '360px',
        height: '1206.21px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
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
