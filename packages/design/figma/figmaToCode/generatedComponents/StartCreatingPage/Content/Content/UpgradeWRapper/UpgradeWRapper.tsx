import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'
import PriceTable from './PriceTable/PriceTable'

export default function UpgradeWRapper() {
  return (
    <Wrapper>
      <Header />
      <PriceTable />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='UpgradeWRapper'
      sx={{
        display: 'grid',
        width: '1198px',
        height: '773px',
        borderRadius: '10px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '-36px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
