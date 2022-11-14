import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'
import Socials from './Socials/Socials'
import Terms from './Terms/Terms'

export default function Content() {
  return (
    <Wrapper>
      <Header />
      <Socials />
      <Terms />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '485px',
        height: '597px',
        borderRadius: '34px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '131px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
