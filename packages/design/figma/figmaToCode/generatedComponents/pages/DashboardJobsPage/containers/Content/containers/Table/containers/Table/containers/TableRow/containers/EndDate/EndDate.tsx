import React from 'react'
import Box from '@useweb/ui/Box'

import Label from './containers/Label/Label'

export default function EndDate() {
  return (
    <Wrapper>
      <Label />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='EndDate'
      sx={{
        display: 'grid',
        width: '138px',
        height: '40px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '10px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '16px',
      }}
    >
      {children}
    </Box>
  )
}
