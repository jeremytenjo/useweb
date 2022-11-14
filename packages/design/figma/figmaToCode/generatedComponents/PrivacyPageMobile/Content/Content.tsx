import React from 'react'
import Box from '@useweb/ui/Box'

import Head from './Head/Head'
import Frame239224 from './Frame239224/Frame239224'

export default function Content() {
  return (
    <Wrapper>
      <Head />
      <Frame239224 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '360px',
        height: '3923px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '46px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '123px',
        paddingRight: '123px',
        paddingTop: '50px',
        paddingBottom: '50px',
      }}
    >
      {children}
    </Box>
  )
}
