import React from 'react'
import Box from '@useweb/ui/Box'

import AddCardForm from './AddCardForm/AddCardForm'
import Terms from './Terms/Terms'

export default function Content() {
  return (
    <Wrapper>
      <AddCardForm />
      <Terms />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '384px',
        height: '519px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
