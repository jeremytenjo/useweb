import React from 'react'
import Box from '@useweb/ui/Box'

import MainContent from './MainContent/MainContent'
import Footer from './Footer/Footer'

export default function StudentGamesPage() {
  return (
    <Wrapper>
      <MainContent />
      <Footer />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='StudentGamesPage'
      sx={{
        display: 'grid',
        width: '1920px',
        height: '3072.46px',
        color: 'rgba(248, 249, 250, 1)',
        backgroundColor: 'rgba(248, 249, 250, 1)',
        gridAutoFlow: 'row',
        gridGap: '215px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingBottom: '70px',
      }}
    >
      {children}
    </Box>
  )
}
