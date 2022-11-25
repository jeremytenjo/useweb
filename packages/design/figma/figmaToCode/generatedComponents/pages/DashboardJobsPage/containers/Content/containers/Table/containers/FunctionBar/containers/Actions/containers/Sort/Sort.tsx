import React from 'react'
import Box from '@useweb/ui/Box'

import SortIcon from '../../../../../../../../../../../../icons/Sort/Sort'

export default function Sort() {
  return (
    <Wrapper>
      <SortIcon
        sx={{ width: '13.75px', height: '13.75px', color: 'rgba(28, 28, 28, 1)' }}
        viewBox='0 0 13.75 13.75'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Sort'
      sx={{
        display: 'grid',
        width: '28px',
        height: '28px',
        borderRadius: '8px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '4px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '4px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '4px',
      }}
    >
      {children}
    </Box>
  )
}
