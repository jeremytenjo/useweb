import React from 'react'
import Box from '@useweb/ui/Box'

import Plan from './containers/Plan/Plan'

export type PriceTableProps = any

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
        alignContent: 'start',
        width: '100%',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '25px',
        justifyItems: 'center',
      }}
    >
      {children}
    </Box>
  )
}
