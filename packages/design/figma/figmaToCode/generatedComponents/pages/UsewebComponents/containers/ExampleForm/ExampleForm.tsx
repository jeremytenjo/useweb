import React from 'react'
import Box from '@useweb/ui/Box'

import CreatorSearchTextfield from './containers/CreatorSearchTextfield/CreatorSearchTextfield'

export default function ExampleForm() {
  return (
    <Wrapper>
      <CreatorSearchTextfield />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ExampleForm'
      sx={{
        display: 'grid',
        width: '238.2px',
        height: '36px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
    >
      {children}
    </Box>
  )
}
