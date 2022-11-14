import React from 'react'
import Box from '@useweb/ui/Box'

import Caret from './Caret/Caret'
import Link from './Link/Link'

export default function NavLink() {
  return (
    <Wrapper>
      <GradientBackground />
      <Caret />
      <Link />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='NavLink'
      sx={{
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '16px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}
