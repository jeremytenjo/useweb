import React from 'react'
import Box from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'

import LogIn from '../LogIn/LogIn'

export type ComponentChildrenComponentInstanceProps = any

export default function ComponentChildrenComponentInstance() {
  return (
    <Wrapper>
      <LogIn />

      <Text
        text={`Hello`}
        sx={{
          color: 'rgba(0, 0, 0, 1)',
          fontWeight: 400,
          fontSize: 12,
          lineHeight: '12px',
          textAlign: 'left',
        }}
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ComponentChildrenComponentInstance'
      sx={{
        display: 'grid',
        width: '431px',
        height: '465px',
        backgroundColor: 'rgba(255, 255, 255, 1)',
      }}
    >
      {children}
    </Box>
  )
}
