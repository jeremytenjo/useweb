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
        width: '136px',
        height: '104.29px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '8.619081497192383px',
      }}
      name='submit button'
    >
      {children}
    </MuiButton>
  )
}
