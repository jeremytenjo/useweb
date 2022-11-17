import React from 'react'
import Box from '@useweb/ui/Box'

import Plan from './containers/Plan/Plan'
import Plan from './containers/Plan/Plan'
import Plan from './containers/Plan/Plan'

export default function PriceTable() {
  return (
    <Wrapper>
      <Plan />
      <Plan />
      <Plan />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='PriceTable'
      sx={{
        display: 'grid',
        width: '100%',
        height: '1349.34px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '25px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
