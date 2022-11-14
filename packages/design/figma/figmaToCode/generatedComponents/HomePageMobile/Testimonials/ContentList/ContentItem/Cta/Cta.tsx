import React from 'react'
import Box from '@useweb/ui/Box'

import Frame239183 from './Frame239183/Frame239183'
import Button from './Button/Button'

export default function Cta() {
  return (
    <Wrapper>
      <Frame239183 />
      <Button />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Cta'
      sx={{
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '282px',
        height: '163px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '14px',
      }}
    >
      {children}
    </Box>
  )
}
