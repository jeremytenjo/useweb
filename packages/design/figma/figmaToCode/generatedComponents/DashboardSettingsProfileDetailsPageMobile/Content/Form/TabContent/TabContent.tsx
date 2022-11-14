import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'
import Form from './Form/Form'
import SubmitButton from './SubmitButton/SubmitButton'

export default function TabContent() {
  return (
    <Wrapper>
      <Header />
      <Form />
      <SubmitButton />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='TabContent'
      sx={{
        display: 'grid',
        width: '100%',
        height: '515.76px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        paddingBottom: '17.238162994384766px',
      }}
    >
      {children}
    </Box>
  )
}
