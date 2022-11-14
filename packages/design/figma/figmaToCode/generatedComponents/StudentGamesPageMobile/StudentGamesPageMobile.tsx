import React from 'react'
import Box from '@useweb/ui/Box'

import BrickBackgroundWithColor from './BrickBackgroundWithColor/BrickBackgroundWithColor'
import Header from './Header/Header'
import Content from './Content/Content'
import StudentGames from './StudentGames/StudentGames'
import Footer from './Footer/Footer'

export default function StudentGamesPageMobile() {
  return (
    <Wrapper>
      <BrickBackgroundWithColor />
      <Header />
      <Content />
      <StudentGames />
      <Footer />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='StudentGamesPageMobile'
      sx={{
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '360px',
        height: '2878.97px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}
