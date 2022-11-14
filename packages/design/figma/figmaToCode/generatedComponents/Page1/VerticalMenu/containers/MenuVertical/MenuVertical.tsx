import React from 'react'
import Box from '@useweb/ui/Box'

import IconLabel from './containers/IconLabel/IconLabel'

export default function MenuVertical() {
  return (
    <Wrapper>
      <IconLabel />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='MenuVertical'
      sx={{
        display: 'grid',
        width: '260px',
        height: '34px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '6px',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '32px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '32px',
      }}
    >
      {children}
    </Box>
  )
}
