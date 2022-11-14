import React from 'react'
import MuiButton from '@useweb/ui/Button'

import Button from './Button/Button'
import Button1 from './Button/Button'

export default function Buttons() {
  return (
    <Wrapper>
      <Button />
      <Button1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <MuiButton
      data-id='Buttons'
      sx={{
        display: 'grid',
        width: '238px',
        height: '36px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '16px',
        alignItems: 'center',
        alignContent: 'center',
      }}
      name='buttons'
    >
      {children}
    </MuiButton>
  )
}
