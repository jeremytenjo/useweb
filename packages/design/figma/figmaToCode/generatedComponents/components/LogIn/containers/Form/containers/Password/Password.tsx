import React from 'react'
import Box from '@useweb/ui/Box'

import Label from './containers/Label/Label'
import Placeholder from './containers/Placeholder/Placeholder'
import BottomLabel from './containers/BottomLabel/BottomLabel'

export type PasswordProps = any

export default function Password() {
  return (
    <Wrapper>
      <Label />
      <Placeholder />
      <BottomLabel />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Password'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '250px',
        height: '80px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '5px',
      }}
    >
      {children}
    </Box>
  )
}
