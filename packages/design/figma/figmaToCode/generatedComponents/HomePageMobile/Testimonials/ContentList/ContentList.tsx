import React from 'react'
import Box from '@useweb/ui/Box'

import ContentItem from './ContentItem/ContentItem'
import ContentItem1 from './ContentItem/ContentItem'
import ContentItem2 from './ContentItem/ContentItem'

export default function ContentList() {
  return (
    <Wrapper>
      <ContentItem />
      <ContentItem1 />
      <ContentItem2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ContentList'
      sx={{
        display: 'grid',
        width: '359px',
        height: '300px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '9px',
        paddingLeft: '20px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '20px',
      }}
    >
      {children}
    </Box>
  )
}
