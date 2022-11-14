import React from 'react'
import Box from '@useweb/ui/Box'

import Rectangle731Icon from './Rectangle731/Rectangle731'

export default function Pricing() {
  return (
    <Wrapper>
      <Rectangle731Icon
        sx={{ width: '1911px', height: '874px', color: 'rgba(245, 245, 245, 1)' }}
        viewBox='0 0 1911 874'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Pricing'
      sx={{
        display: 'grid',
        width: '1911px',
        height: '874px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
