import React from 'react'
import Box from '@useweb/ui/Box'

export default function FeedbackForm() {
  return (
    <Wrapper>
      <div>asfasd</div>
      <div>asfasd</div>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='FeedbackForm'
      sx={{
        display: 'grid',
        width: '320.02px',
        height: '203px',
        borderRadius: '16px',
        backgroundColor: 'rgba(243, 243, 243, 0.9)',
        gridAutoFlow: 'row',
        gridGap: '2px',
        paddingLeft: '16px',
        paddingRight: '16px',
        backdropFilter: 'blur(2px)',
      }}
    >
      {children}
    </Box>
  )
}
