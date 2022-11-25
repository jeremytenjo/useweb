import React from 'react'
import MuiButton from '@useweb/ui/Button'

import Button from './containers/Button/Button'
import Button1 from './containers/Button/Button'
import Button2 from './containers/Button/Button'
import Button3 from './containers/Button/Button'

export default function Buttons() {
  return (
    <Wrapper>
      <Button />
      <Button1 />
      <Button2 />
      <Button3 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <MuiButton
      data-id='Buttons'
      sx={{
        display: 'grid',
        width: '136px',
        height: '28px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '8px',
        alignItems: 'center',
        alignContent: 'center',
      }}
      name='buttons'
    >
      {children}
    </MuiButton>
  )
}
