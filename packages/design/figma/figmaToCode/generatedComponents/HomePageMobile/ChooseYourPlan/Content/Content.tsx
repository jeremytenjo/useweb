import React from 'react'
import Box from '@useweb/ui/Box'

import Title from './Title/Title'
import Button from './Button/Button'

export default function Content() {
  return (
    <Wrapper>
      <Title />
      <Button />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '263px',
        height: '150.01px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '45px',
        justifyContent: 'center',
        alignContent: 'start',
        paddingLeft: '1px',
        paddingRight: '1px',
      }}
    >
      {children}
    </Box>
  )
}
