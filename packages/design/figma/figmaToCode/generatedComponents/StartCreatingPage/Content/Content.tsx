import React from 'react'
import Box from '@useweb/ui/Box'

import PublicHeaderSmall from './PublicHeaderSmall/PublicHeaderSmall'
import Header from './Header/Header'
import Content2 from './Content/Content'

export default function Content() {
  return (
    <Wrapper>
      <PublicHeaderSmall />
      <Header />
      <Content2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '1920px',
        height: '2642.72px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '89px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
