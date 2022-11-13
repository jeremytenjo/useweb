import React from 'react'
import Box from '@useweb/ui/Box'

import Frame239223 from './Frame239223/Frame239223'
import Button from './Button/Button'

export default function ContentHidden() {
  return (
    <Wrapper>
      <Frame239223 />
      <Button />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='ContentHidden'
      sx={{
        display: 'grid',
        width: '176.33px',
        height: '36.01px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '45px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '1px',
        paddingRight: '1px',
      }}
    >
      {children}
    </Box>
  )
}
