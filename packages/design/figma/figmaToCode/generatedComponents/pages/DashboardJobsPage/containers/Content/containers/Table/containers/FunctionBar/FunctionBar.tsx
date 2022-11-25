import React from 'react'
import Box from '@useweb/ui/Box'

import Actions from './containers/Actions/Actions'
import Search from './containers/Search/Search'

export default function FunctionBar() {
  return (
    <Wrapper>
      <Actions />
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
        width: '100%',
        height: '44px',
        color: 'rgba(247, 249, 251, 1)',
        backgroundColor: 'rgba(247, 249, 251, 1)',
        borderRadius: '8px',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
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
