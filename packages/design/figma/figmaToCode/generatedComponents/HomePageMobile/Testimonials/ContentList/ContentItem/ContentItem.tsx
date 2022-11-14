import React from 'react'
import Box from '@useweb/ui/Box'

import Cta from './Cta/Cta'

export default function ContentItem() {
  return (
    <Wrapper>
      <Cta />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ContentItem'
      sx={{
        display: 'grid',
        width: '316px',
        height: '300px',
        color: 'rgba(239, 245, 249, 1)',
        backgroundColor: 'rgba(239, 245, 249, 1)',
        borderRadius: '5px',
        gridAutoFlow: 'row',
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
