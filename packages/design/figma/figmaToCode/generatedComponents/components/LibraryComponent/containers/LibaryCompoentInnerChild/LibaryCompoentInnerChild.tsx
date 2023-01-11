import React from 'react'
import Box from '@useweb/ui/Box'

import Inner from './containers/Inner/Inner'

export type LibaryCompoentInnerChildProps = any

export default function LibaryCompoentInnerChild() {
  return (
    <Wrapper>
      <Inner />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='LibaryCompoentInnerChild'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '96px',
        height: '114px',
        backgroundColor: 'rgba(255, 235, 235, 1)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        paddingLeft: '10px',
        paddingRight: '10px',
        paddingTop: '10px',
        paddingBottom: '10px',
      }}
    >
      {children}
    </Box>
  )
}
