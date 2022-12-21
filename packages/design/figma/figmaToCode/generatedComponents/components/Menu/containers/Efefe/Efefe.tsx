import React from 'react'
import Box from '@useweb/ui/Box'

import IconLabel from './containers/IconLabel/IconLabel'
import VuesaxLinearArrowdown from './containers/VuesaxLinearArrowdown/VuesaxLinearArrowdown'

export default function Efefe() {
  return (
    <Wrapper>
      <IconLabel />
      <VuesaxLinearArrowdown />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Efefe'
      sx={{
        display: 'grid',
        width: '260px',
        height: '34px',
        color: 'rgba(146, 95, 240, 1)',
        backgroundColor: 'rgba(146, 95, 240, 1)',
        borderRadius: '6px',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
        paddingLeft: '16px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '16px',
      }}
    >
      {children}
    </Box>
  )
}
