import React from 'react'
import Box from '@useweb/ui/Box'

import Buttons from './containers/Buttons/Buttons'
import Search from './containers/Search/Search'

export default function FunctionBar() {
  return (
    <Wrapper>
      <Buttons />
      <Search />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='FunctionBar'
      sx={{
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '100%',
        height: '44px',
        color: 'rgba(247, 249, 251, 1)',
        backgroundColor: 'rgba(247, 249, 251, 1)',
        borderRadius: '8px',
        gridAutoFlow: 'column',
        gridGap: '16px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '8px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '8px',
      }}
    >
      {children}
    </Box>
  )
}
