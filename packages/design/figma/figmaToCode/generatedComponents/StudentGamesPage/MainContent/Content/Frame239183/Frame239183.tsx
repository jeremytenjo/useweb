import React from 'react'
import Box from '@useweb/ui/Box'

import Frame239196 from './Frame239196/Frame239196'
import Frame239197 from './Frame239197/Frame239197'
import Frame239198 from './Frame239198/Frame239198'
import Frame239199 from './Frame239199/Frame239199'

export default function Frame239183() {
  return (
    <Wrapper>
      <Frame239196 />
      <Frame239197 />
      <Frame239198 />
      <Frame239199 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239183'
      sx={{
        display: 'grid',
        width: '1257px',
        height: '1476.46px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '38px',
      }}
    >
      {children}
    </Box>
  )
}
