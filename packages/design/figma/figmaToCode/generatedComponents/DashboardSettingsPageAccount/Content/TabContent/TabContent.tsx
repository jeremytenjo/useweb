import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'
import Frame239218 from './Frame239218/Frame239218'

export default function TabContent() {
  return (
    <Wrapper>
      <Header />
      <Frame239218 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='TabContent'
      sx={{
        display: 'grid',
        width: '100%',
        height: '914px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '50px',
        paddingBottom: '0px',
        paddingTop: '0px',
      }}
    >
      {children}
    </Box>
  )
}
