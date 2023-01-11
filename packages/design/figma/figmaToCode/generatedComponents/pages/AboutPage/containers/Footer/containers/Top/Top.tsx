import React from 'react'
import Box from '@useweb/ui/Box'

import Frame_239229 from './containers/Frame_239229/Frame_239229'
import Links from './containers/Links/Links'

export type TopProps = any

export default function Top() {
  return (
    <Wrapper>
      <Frame_239229 />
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
