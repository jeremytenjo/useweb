import React from 'react'
import Box from '@useweb/ui/Box'

import Content from './Content/Content'
import Plans from './Plans/Plans'

export default function ChooseYourPlan() {
  return (
    <Wrapper>
      <Content />
      <Plans />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ChooseYourPlan'
      sx={{
        display: 'grid',
        width: '360px',
        height: '1761.04px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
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
