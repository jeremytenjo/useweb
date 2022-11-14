import React from 'react'
import Box from '@useweb/ui/Box'

import Icon from './Icon/Icon'
import Text from './Text/Text'

export default function ContactItem() {
  return (
    <Wrapper>
      <Icon />
      <Text />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ContactItem'
      sx={{
        display: 'grid',
        width: '190.03px',
        height: '50px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '14.030717849731445px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}
