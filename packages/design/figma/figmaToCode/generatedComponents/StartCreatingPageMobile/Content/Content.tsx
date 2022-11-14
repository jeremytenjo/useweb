import React from 'react'
import Box from '@useweb/ui/Box'

import Head from './Head/Head'
import GamesList from './GamesList/GamesList'
import VideoWrapper from './VideoWrapper/VideoWrapper'
import Description from './Description/Description'
import ChooseYourPlan from './ChooseYourPlan/ChooseYourPlan'

export default function Content() {
  return (
    <Wrapper>
      <Head />
      <GamesList />
      <VideoWrapper />
      <Description />
      <ChooseYourPlan />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '360px',
        height: '3769px',
        color: 'rgba(0, 31, 69, 1)',
        backgroundColor: 'rgba(0, 31, 69, 1)',
        gridAutoFlow: 'row',
        gridGap: '46px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '123px',
        paddingRight: '123px',
        paddingTop: '50px',
        paddingBottom: '50px',
      }}
    >
      {children}
    </Box>
  )
}
