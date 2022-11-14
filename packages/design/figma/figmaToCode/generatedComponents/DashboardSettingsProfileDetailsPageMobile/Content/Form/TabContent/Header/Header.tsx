import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Header() {
  return (
    <Wrapper>
      <UpdateYourPhotoAndPeText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Header'
      sx={{
        display: 'grid',
        width: '316px',
        height: '45px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '8.619081497192383px',
      }}
    >
      {children}
    </Box>
  )
}

const UpdateYourPhotoAndPeText = () => {
  return (
    <UsewebText
      text={'Update your photo and personal details here'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '21.547704696655273px',
        textAlign: 'left',
      }}
    />
  )
}
