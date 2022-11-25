import React from 'react'
import Box from '@useweb/ui/Box'

import MenuIcon from '../../../../../../../../../../icons/Menu/Menu'

import Plus from './containers/Plus/Plus'
import Filter from './containers/Filter/Filter'
import Sort from './containers/Sort/Sort'

export default function Actions() {
  return (
    <Wrapper>
      <Plus />
      <Filter />
      <Sort />
      <MenuIcon
        sx={{ width: '12.5px', height: '2.5px', color: 'rgba(28, 28, 28, 1)' }}
        viewBox='0 0 12.5 2.5'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Actions'
      sx={{
        display: 'grid',
        width: '120.5px',
        height: '28px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '8px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}
