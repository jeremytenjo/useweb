import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './containers/Header/Header'
import Message from './containers/Message/Message'
import CtAs from './containers/CtAs/CtAs'

export type ContentProps = any

export default function Content() {
  return (
    <Wrapper>
      <Header />
      <Message />
      <CtAs />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '244px',
        height: '144px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
    >
      {children}
    </Box>
  )
}
