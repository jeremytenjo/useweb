import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Frame_239230 from './containers/Frame_239230/Frame_239230'

export type TestimonialProps = any

export default function Testimonial() {
  return (
    <Wrapper>
      <Frame_239230 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Testimonial'
      sx={{
        display: 'grid',
        alignContent: 'start',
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
    </UsewebBox>
  )
}
