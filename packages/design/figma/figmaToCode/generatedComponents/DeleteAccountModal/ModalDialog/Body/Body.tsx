import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Body() {
  return (
    <Wrapper>
      <ThisIsPlaceHolderTexText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Body'
      sx={{
        display: 'grid',
        width: '552px',
        height: '94px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        paddingBottom: '24px',
      }}
    >
      {children}
    </Box>
  )
}

const ThisIsPlaceHolderTexText = () => {
  return (
    <UsewebText
      text={
        'Your personal data will be deleted permanenty and plan will be canceled when you delete your account. This action is irreversable.'
      }
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '20px',
        textAlign: 'left',
      }}
    />
  )
}
