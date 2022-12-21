import React from 'react'
import Box from '@useweb/ui/Box'

import Frame_239233 from './containers/Frame_239233/Frame_239233'
import Frame_239232 from './containers/Frame_239232/Frame_239232'
import Button from './containers/Button/Button'

export default function Testimonials() {
  return (
    <Wrapper>
      <Frame_239233 />
      <Frame_239232 />
      <Button />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Testimonials'
      sx={{
        display: 'grid',
        width: '1345.07px',
        height: '584.03px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '57.88125228881836px',
      }}
    >
      {children}
    </Box>
  )
}
