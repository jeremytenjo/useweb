import React from 'react'
import Box from '@useweb/ui/Box'

import Frame239230 from './containers/Frame239230/Frame239230'

export default function Testimonial() {
  return (
    <Wrapper>
      <Frame239230 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Testimonial'
      sx={{
        display: 'grid',
        width: '1425.07px',
        height: '844.03px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        paddingLeft: '20px',
        paddingRight: '20px',
        paddingTop: '110px',
        paddingBottom: '110px',
      }}
    >
      {children}
    </Box>
  )
}
