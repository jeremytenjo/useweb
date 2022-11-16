import React from 'react'
import Box from '@useweb/ui/Box'

import Button from './containers/Button/Button'

export default function Cta() {
  return (
    <Wrapper>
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
        width: '100%',
        height: '33px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '13.859153747558594px',
      }}
    >
      {children}
    </Box>
  )
}
