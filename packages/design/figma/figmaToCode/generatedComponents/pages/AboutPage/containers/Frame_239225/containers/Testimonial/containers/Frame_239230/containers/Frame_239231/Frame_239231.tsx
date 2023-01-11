import React from 'react'
import Box from '@useweb/ui/Box'

import Testimonials from './containers/Testimonials/Testimonials'

export type Frame_239231Props = any

export default function Frame_239231() {
  return (
    <Wrapper>
      <Testimonials />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame_239231'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '1365.07px',
        height: '604.03px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        paddingLeft: '10px',
        paddingRight: '10px',
        paddingTop: '10px',
        paddingBottom: '10px',
      }}
    >
      {children}
    </Box>
  )
}
