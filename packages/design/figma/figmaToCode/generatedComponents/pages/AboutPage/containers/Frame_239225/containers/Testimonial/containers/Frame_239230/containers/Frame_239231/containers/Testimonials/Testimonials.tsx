import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebButton from '@useweb/ui/Button'

import Frame_239233 from './containers/Frame_239233/Frame_239233'
import Frame_239232 from './containers/Frame_239232/Frame_239232'

export type TestimonialsProps = any

export default function Testimonials() {
  return (
    <Wrapper>
      <Frame_239233 />
      <Frame_239232 />
      <UsewebButton name='Button'>Start your Journey</UsewebButton>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Testimonials'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '1345.07px',
        height: '584.03px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '57.88125228881836px',
      }}
    >
      {children}
    </UsewebBox>
  )
}
