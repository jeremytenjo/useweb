import React from 'react'
import Box from '@useweb/ui/Box'

import Frame42913 from './Frame42913/Frame42913'
import Frame42920 from './Frame42920/Frame42920'
import Frame42914 from './Frame42914/Frame42914'

export default function Frame42916() {
  return (
    <Wrapper>
      <Frame42913 />
      <Frame42920 />
      <Line253 />
      <Frame42914 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame42916'
      sx={{
        display: 'grid',
        width: '376.21px',
        height: '607.06px',
        background:
          'linear-gradient(0deg, rgba(3, 61, 134, 1) 0%, rgba(61, 129, 232, 1) 100%)',
        borderRadius: '12.825201988220215px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '25.65040397644043px',
        paddingLeft: '42.75067138671875px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '42.75067138671875px',
      }}
    >
      {children}
    </Box>
  )
}

const Line253 = () => {
  return (
    <Box
      data-id='Line253'
      sx={{
        width: '290.7px',
        height: '0px',
        borderColor: 'rgba(60, 67, 83, 1)',
        borderWidth: '1.0687668323516846px',
      }}
    >
      Line253
    </Box>
  )
}
