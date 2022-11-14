import React from 'react'
import Box from '@useweb/ui/Box'

import PriceTable from './PriceTable/PriceTable'

export default function Plans() {
  return (
    <Wrapper>
      <PriceTable />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Plans'
      sx={{
        display: 'grid',
        width: '324.9px',
        height: '1461.03px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '38px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '10px',
        paddingRight: '10px',
        paddingTop: '10px',
        paddingBottom: '10px',
      }}
    >
      {children}
    </Box>
  )
}
