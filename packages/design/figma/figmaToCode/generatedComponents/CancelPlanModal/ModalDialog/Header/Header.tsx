import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import IconCloseRound from './IconCloseRound/IconCloseRound'

export default function Header() {
  return (
    <Wrapper>
      <ModalDialogText />
      <IconCloseRound />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Header'
      sx={{
        display: 'grid',
        width: '558px',
        height: '71px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
        paddingTop: '0px',
        paddingBottom: '0px',
      }}
    >
      {children}
    </Box>
  )
}

const ModalDialogText = () => {
  return (
    <UsewebText
      text={'Cancel Pro plan?'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 18,
        fontFamily: 'Poppins',
        lineHeight: '21.600000381469727px',
        textAlign: 'left',
      }}
    />
  )
}
