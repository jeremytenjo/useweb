import React from 'react'
import Box from '@useweb/ui/Box'

import Caret from './Caret/Caret'
import Link from './Link/Link'

export default function NavLink() {
  return (
    <Wrapper>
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
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        height: '43px',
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
