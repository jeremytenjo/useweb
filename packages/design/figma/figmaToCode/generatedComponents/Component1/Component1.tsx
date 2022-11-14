import React from 'react'
import Box from '@useweb/ui/Box'

import TypeDefault from './TypeDefault/TypeDefault'
import TypeInactive from './TypeInactive/TypeInactive'
import TypeFocus from './TypeFocus/TypeFocus'
import TypeActive from './TypeActive/TypeActive'
import TypeError from './TypeError/TypeError'

export default function Component1() {
  return (
    <Wrapper>
      <TypeDefault />
      <TypeInactive />
      <TypeFocus />
      <TypeActive />
      <TypeError />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Component1'
      sx={{
        borderColor: 'rgba(151, 71, 255, 1)',
        borderWidth: '1px',
        borderRadius: '5px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
