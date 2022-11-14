import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Frame42919 from './Frame42919/Frame42919'

export default function Frame42913() {
  return (
    <Wrapper>
      <FamilyPLanText />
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
        width: '291.7px',
        height: '197.93px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '17.100269317626953px',
      }}
    >
      {children}
    </Box>
  )
}

const FamilyPLanText = () => {
  return (
    <UsewebText
      text={'Family PLan'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 14.962736129760742,
        fontFamily: 'Poppins',
        lineHeight: '25.65040397644043px',
        textAlign: 'left',
      }}
    />
  )
}
