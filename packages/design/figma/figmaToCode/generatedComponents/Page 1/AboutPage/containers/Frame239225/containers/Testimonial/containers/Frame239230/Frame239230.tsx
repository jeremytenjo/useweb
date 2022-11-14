import React from 'react'
import Box from '@useweb/ui/Box'

import Frame239231 from './containers/Frame239231/Frame239231'

export default function Frame239230() {
  return (
    <Wrapper>
      <Frame239231 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239230'
      sx={{
        display: 'grid',
        width: '1385.07px',
        height: '624.03px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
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
