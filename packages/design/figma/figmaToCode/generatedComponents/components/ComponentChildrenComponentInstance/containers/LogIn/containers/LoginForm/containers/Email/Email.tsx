import React from 'react'
import Box from '@useweb/ui/Box'

import Label from './containers/Label/Label'
import Placeholder from './containers/Placeholder/Placeholder'

export type EmailProps = any

export default function Email() {
  return (
    <Wrapper>
      <Label />
      <Placeholder />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Email'
      sx={{
        display: 'grid',
        alignContent: 'start',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '5px',
      }}
    >
      {children}
    </Box>
  )
}
