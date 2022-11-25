import React from 'react'
import Box from '@useweb/ui/Box'

import PlusIcon from '../../../../../../../../../../../../icons/Plus/Plus'

export default function Plus() {
  return (
    <Wrapper>
      <PlusIcon
        sx={{ width: '12.5px', height: '12.5px', color: 'rgba(28, 28, 28, 1)' }}
        viewBox='0 0 12.5 12.5'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Plus'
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
