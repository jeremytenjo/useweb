import React from 'react'
import Box from '@useweb/ui/Box'

import ModalDialog from './ModalDialog/ModalDialog'

export default function CancelPlanModal() {
  return (
    <Wrapper>
      <ModalDialog />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CancelPlanModal'
      sx={{
        display: 'grid',
        width: '600px',
        height: '183px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '9px',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
    >
      {children}
    </Box>
  )
}
