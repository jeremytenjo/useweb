import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Left() {
  return (
    <Wrapper>
      <ProfilePhotoText />
      <ThisWillBeDisplayedOText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Left'
      sx={{
        display: 'grid',
        width: '256px',
        height: '32.62px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '8.619081497192383px',
      }}
    >
      {children}
    </Box>
  )
}

const ProfilePhotoText = () => {
  return (
    <UsewebText
      text={'Profile photo'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 15,
        fontFamily: 'Poppins',
        lineHeight: '11.635760307312012px',
        textAlign: 'left',
      }}
    />
  )
}

const ThisWillBeDisplayedOText = () => {
  return (
    <UsewebText
      text={'This will be displayed on your profile'}
      sx={{
        color: 'rgba(215, 215, 215, 1)',
        fontWeight: 500,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '11.635760307312012px',
        textAlign: 'left',
      }}
    />
  )
}
