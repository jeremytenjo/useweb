import React from 'react'
import Box from '@useweb/ui/Box'

import Header0 from './Header/Header'
import OtherAmazonCaseStdi from './OtherAmazonCaseStdi/OtherAmazonCaseStdi'

export default function Header() {
  return (
    <Wrapper>
      <Header0 />
      <OtherAmazonCaseStdi />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Header'
      sx={{
        display: 'grid',
        width: '100%',
        height: '1185px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
    >
      {children}
    </Box>
  )
}
