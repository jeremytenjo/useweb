import React from 'react'
import Box from '@useweb/ui/Box'

import Upgrae from './Upgrae/Upgrae'

export default function UpgradeWRapper() {
  return (
    <Wrapper>
      <Upgrae />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='UpgradeWRapper'
      sx={{
        display: 'grid',
        width: '237px',
        height: '285px',
        position: 'absolute',
        left: '0px',
        top: '0px',
        borderRadius: '10px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '20px',
        paddingBottom: '40px',
      }}
    >
      {children}
    </Box>
  )
}
