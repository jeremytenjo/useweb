import React from 'react'
import Box from '@useweb/ui/Box'

import ContinueWatchingContinueWatchingList from './ContinueWatchingContinueWatchingList/ContinueWatchingContinueWatchingList'
import GamesCoursesPreviewList from './GamesCoursesPreviewList/GamesCoursesPreviewList'
import CaseStudiesCoursesPreviewList from './CaseStudiesCoursesPreviewList/CaseStudiesCoursesPreviewList'

export default function Content() {
  return (
    <Wrapper>
      <ContinueWatchingContinueWatchingList />
      <GamesCoursesPreviewList />
      <CaseStudiesCoursesPreviewList />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '100%',
        height: '1096px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '25px',
        paddingLeft: '40px',
        paddingTop: '0px',
        paddingBottom: '0px',
      }}
    >
      {children}
    </Box>
  )
}
