import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function AvatarName() {
  return (
    <Wrapper>
      <TextText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='AvatarName'
      sx={{
        display: 'grid',
        width: '134px',
        height: '32px',
        borderRadius: '8px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '8px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '4px',
        paddingRight: '8px',
        paddingTop: '4px',
        paddingBottom: '4px',
      }}
    >
      {children}
    </Box>
  )
}

const TextText = () => {
  return (
    <UsewebText
      text={'Katherine Moss'}
      sx={{
        color: 'rgba(28, 28, 28, 1)',
        fontWeight: 400,
        fontSize: 12,
        fontFamily: 'Inter',
        lineHeight: '18px',
        textAlign: 'left',
      }}
    />
  )
}
