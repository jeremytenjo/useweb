import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Frame42919 from './Frame42919/Frame42919'

export default function Frame42913() {
  return (
    <Wrapper>
      <SchoolPlanText />
      <Frame42919 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame42913'
      sx={{
        display: 'grid',
        width: '236.61px',
        height: '160.25px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '13.859153747558594px',
      }}
    >
      {children}
    </Box>
  )
}

const SchoolPlanText = () => {
  return (
    <UsewebText
      text={'school plan'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        fontWeight: 500,
        fontSize: 12.126760482788086,
        textAlign: 'TOP',
        fontFamily: 'Poppins',
        lineHeight: '20.78873062133789px',
      }}
    />
  )
}
