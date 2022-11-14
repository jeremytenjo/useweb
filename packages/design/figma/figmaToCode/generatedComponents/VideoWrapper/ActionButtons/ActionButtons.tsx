import React from 'react'
import MuiButton from '@useweb/ui/Button'

import Button from './Button/Button'

export default function ActionButtons() {
  return (
    <Wrapper>
      <Button />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <MuiButton
      data-id='ActionButtons'
      sx={{
        display: 'grid',
        width: '100%',
        height: '36px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
      name='action buttons'
    >
      {children}
    </MuiButton>
  )
}
