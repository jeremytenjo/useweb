import React from 'react'
import MuiButton from '@useweb/ui/Button'

import Button from './Button/Button'

export default function SubmitButton() {
  return (
    <Wrapper>
      <Button />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <MuiButton
      data-id='SubmitButton'
      sx={{
        display: 'grid',
        width: '166px',
        height: '121px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
      name='submit button'
    >
      {children}
    </MuiButton>
  )
}
