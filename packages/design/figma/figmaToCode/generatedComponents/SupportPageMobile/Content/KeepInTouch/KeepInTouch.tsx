import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'
import Form from './Form/Form'
import Button from './Button/Button'

export default function KeepInTouch() {
  return (
    <Wrapper>
      <Header />
      <Form />
      <Button />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='KeepInTouch'
      sx={{
        display: 'grid',
        width: '310px',
        height: '577px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '25.28443717956543px',
      }}
    >
      {children}
    </Box>
  )
}
