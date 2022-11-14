import React from 'react'
import Box from '@useweb/ui/Box'

import Frame239229 from './containers/Frame239229/Frame239229'
import Links from './containers/Links/Links'

export default function Top() {
  return (
    <Wrapper>
      <Frame239229 />
      <Links />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Top'
      sx={{
        display: 'grid',
        width: '797px',
        height: '262px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '44px',
      }}
    >
      {children}
    </Box>
  )
}
