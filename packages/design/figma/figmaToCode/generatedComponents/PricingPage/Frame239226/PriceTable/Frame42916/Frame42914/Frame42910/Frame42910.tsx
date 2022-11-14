import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import FillSystemCheckDoubleFill from './FillSystemCheckDoubleFill/FillSystemCheckDoubleFill'

export default function Frame42910() {
  return (
    <Wrapper>
      <FillSystemCheckDoubleFill />
      <EverythingInProPlanText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame42910'
      sx={{
        display: 'grid',
        width: '291.7px',
        height: '26px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '12.825201988220215px',
      }}
    >
      {children}
    </Box>
  )
}

const EverythingInProPlanText = () => {
  return (
    <UsewebText
      text={'Everything in Pro plan'}
      sx={{
        color: 'rgba(246, 247, 249, 1)',
        fontWeight: 400,
        fontSize: 14.962736129760742,
        fontFamily: 'Poppins',
        lineHeight: '25.65040397644043px',
        textAlign: 'center',
      }}
    />
  )
}
