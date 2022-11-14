import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Frame239195 from './Frame239195/Frame239195'
import CreatorInfo from './CreatorInfo/CreatorInfo'
import Stats from './Stats/Stats'
import Button from './Button/Button'

export default function SizeDesktop() {
  return (
    <Wrapper>
      <Frame239195 />
      <BloxExtremeText />
      <CreatorInfo />
      <Stats />
      <Button />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='SizeDesktop'
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        borderRadius: '10px',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        gridAutoFlow: 'row',
        gridGap: '9px',
        paddingLeft: '18px',
        paddingRight: '18px',
        paddingTop: '18px',
        paddingBottom: '18px',
      }}
    >
      {children}
    </Box>
  )
}

const BloxExtremeText = () => {
  return (
    <UsewebText
      text={'Blox Extreme'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 700,
        fontSize: 13.457365036010742,
        fontFamily: 'Poppins',
        lineHeight: '18.503877639770508px',
        textAlign: 'center',
      }}
    />
  )
}
