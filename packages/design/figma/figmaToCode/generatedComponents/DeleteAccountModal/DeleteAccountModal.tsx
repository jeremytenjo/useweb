import React from 'react'
import Box from '@useweb/ui/Box'

import ModalDialog from './ModalDialog/ModalDialog'

export default function DeleteAccountModal() {
  return (
    <Wrapper>
      <ModalDialog />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='DeleteAccountModal'
      sx={{
        display: 'grid',
        width: '600px',
        height: '233px',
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
