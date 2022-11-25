import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Button from './containers/Button/Button'
import Button2 from './containers/Button/Button'

export default function Breadcrumb() {
  return (
    <Wrapper>
      <Button />
      <Text />
      <Button2 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Breadcrumb'
      sx={{
        display: 'grid',
        width: '151px',
        height: '28px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '4px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const Text = () => {
  return (
    <UsewebText
      text={'/'}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Inter',
        lineHeight: '20px',
        textAlign: 'left',
      }}
    />
  )
}
