import React from 'react'
import Box from '@useweb/ui/Box'

import Upgrade from './Upgrade/Upgrade'

export default function UpgradeWRapper() {
  return (
    <Wrapper>
      <Upgrade />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='UpgradeWRapper'
      sx={{
        display: 'grid',
        width: '360px',
        height: '139px',
        position: 'absolute',
        left: '0px',
        top: '0px',
        borderRadius: '10px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '20px',
        paddingRight: '20px',
      }}
    >
      {children}
    </Box>
  )
}
