import React from 'react'
import Box from '@useweb/ui/Box'

import Frame239233 from './Frame239233/Frame239233'
import Frame239232 from './Frame239232/Frame239232'
import Button from './Button/Button'

export default function Testimonials() {
  return (
    <Wrapper>
      <Frame239233 />
      <Frame239232 />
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
        justifyContent: 'center',
        alignContent: 'auto',
        alignItems: 'center',
      }}
    >
      {children}
    </Box>
  )
}
