import React from 'react'
import Box from '@useweb/ui/Box'

import PoweredByStripeLgoo from './PoweredByStripeLgoo/PoweredByStripeLgoo'

export default function Powered() {
  return (
    <Wrapper>
      <PoweredByStripeLgoo />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Powered'
      sx={{
        display: 'grid',
        width: '100%',
        height: '43px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
