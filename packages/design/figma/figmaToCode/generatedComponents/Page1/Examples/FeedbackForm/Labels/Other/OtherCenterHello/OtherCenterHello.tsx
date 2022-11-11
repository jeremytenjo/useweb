import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import IconOtherIcon from './IconOther/IconOther'

export default function OtherCenterHello() {
  return (
    <Wrapper>
      <IconOtherIcon
        sx={{ width: '35px', height: '7px', color: 'rgba(45, 55, 72, 1)' }}
        viewBox='0 0 35 7'
      />
      <TitleText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='OtherCenterHello'
      sx={{
        display: 'grid',
        width: '36px',
        height: '70px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        justifyContent: 'space-between',
        alignContent: 'space-between',
        alignItems: 'start',
        paddingTop: '20px',
      }}
    >
      {children}
    </Box>
  )
}

const TitleText = () => {
  return (
    <UsewebText
      text={'Other'}
      sx={{
        color: 'rgba(74, 85, 104, 1)',
        backgroundColor: 'rgba(74, 85, 104, 1)',
        fontWeight: 600,
        fontSize: 14,
        textAlign: 'CENTER',
        fontFamily: 'Roboto',
        lineHeight: '14px',
      }}
    />
  )
}
