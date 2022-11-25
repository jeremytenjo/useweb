import React from 'react'
import Box from '@useweb/ui/Box'

import FilterIcon from '../../../../../../../../../../../../icons/Filter/Filter'

export default function Filter() {
  return (
    <Wrapper>
      <FilterIcon
        sx={{ width: '17.5px', height: '8.75px', color: 'rgba(28, 28, 28, 1)' }}
        viewBox='0 0 17.5 8.75'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Filter'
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
