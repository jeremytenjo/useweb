import React from 'react'
import Box from '@useweb/ui/Box'

import MakeOfferButton from './containers/MakeOfferButton/MakeOfferButton'

export default function CtAs() {
  return (
    <Wrapper>
      <MakeOfferButton />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CtAs'
      sx={{
        display: 'grid',
        width: '100%',
        height: '34px',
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
