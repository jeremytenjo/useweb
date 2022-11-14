import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Button from './Button/Button'

export default function Ctas() {
  return (
    <Wrapper>
      <DocsText />
      <Button />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Ctas'
      sx={{
        display: 'grid',
        width: '218px',
        height: '50px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const DocsText = () => {
  return (
    <UsewebText
      text={'Login'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '24px',
        textAlign: 'center',
      }}
    />
  )
}
