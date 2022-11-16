import React from 'react'
import Box from '@useweb/ui/Box'

import Email from './containers/Email/Email'
import Password from './containers/Password/Password'
import Buttons from './containers/Buttons/Buttons'

export default function Form() {
  return (
    <Wrapper>
      <Email />
      <Password />
      <Buttons />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Form'
      sx={{
        display: 'grid',
        width: '250px',
        height: '227px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}
