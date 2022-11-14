import React from 'react'
import Box from '@useweb/ui/Box'

import CoverImage from './CoverImage/CoverImage'
import Video from './Video/Video'
import Info from './Info/Info'
import CaseStudies from './CaseStudies/CaseStudies'

export default function Content() {
  return (
    <Wrapper>
      <CoverImage />
      <Video />
      <Info />
      <CaseStudies />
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
        height: '1813.31px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '30px',
        paddingLeft: '20px',
        paddingRight: '20px',
        paddingTop: '10px',
        paddingBottom: '20px',
      }}
    >
      {children}
    </Box>
  )
}
