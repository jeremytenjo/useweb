import React from 'react'
import Box from '@useweb/ui/Box'

import Blue1 from './containers/Blue1/Blue1'
import Blue2 from './containers/Blue2/Blue2'
import Blue3 from './containers/Blue3/Blue3'
import Blue4 from './containers/Blue4/Blue4'
import Blue5 from './containers/Blue5/Blue5'
import Blue6 from './containers/Blue6/Blue6'
import Blue7 from './containers/Blue7/Blue7'
import Blue22 from './containers/Blue22/Blue22'
import Blue1444 from './containers/Blue1444/Blue1444'
import Blue14443 from './containers/Blue14443/Blue14443'
import Blue1234 from './containers/Blue1234/Blue1234'
import Blue1666 from './containers/Blue1666/Blue1666'
import Blue12323 from './containers/Blue12323/Blue12323'
import Blue1555 from './containers/Blue1555/Blue1555'
import Blue1999 from './containers/Blue1999/Blue1999'

export default function Colors() {
  return (
    <Wrapper>
      <Blue1 />
      <Blue2 />
      <Blue3 />
      <Blue4 />
      <Blue5 />
      <Blue6 />
      <Blue7 />
      <Blue22 />
      <Blue1444 />
      <Blue14443 />
      <Blue1234 />
      <Blue1666 />
      <Blue12323 />
      <Blue1555 />
      <Blue1999 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Colors'
      sx={{
        display: 'grid',
        width: '300px',
        height: '750px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}
