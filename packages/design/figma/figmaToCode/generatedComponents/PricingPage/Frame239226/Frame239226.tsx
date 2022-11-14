import React from 'react'
import Box from '@useweb/ui/Box'

import PriceTable from './PriceTable/PriceTable'
import Testimonial from './Testimonial/Testimonial'

export default function Frame239226() {
  return (
    <Wrapper>
      <PriceTable />
      <Testimonial />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239226'
      sx={{
        display: 'grid',
        width: '1921px',
        height: '1916px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '152px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
