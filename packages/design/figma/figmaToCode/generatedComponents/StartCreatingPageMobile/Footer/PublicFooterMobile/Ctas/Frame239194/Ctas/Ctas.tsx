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
        width: '173.24px',
        height: '37.26px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '16.60714340209961px',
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
        fontWeight: 700,
        fontSize: 14.946428298950195,
        fontFamily: 'Poppins',
        lineHeight: '22.41964340209961px',
        textAlign: 'center',
      }}
    />
  )
}
