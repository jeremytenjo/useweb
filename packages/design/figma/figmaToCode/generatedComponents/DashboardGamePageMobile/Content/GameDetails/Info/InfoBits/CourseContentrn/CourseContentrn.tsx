import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function CourseContentrn() {
  return (
    <Wrapper>
      <CreateYourOwnRobloxPText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CourseContentrn'
      sx={{
        display: 'grid',
        width: '183px',
        height: '114px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
      }}
    >
      {children}
    </Box>
  )
}

const CreateYourOwnRobloxPText = () => {
  return (
    <UsewebText
      text={
        'Create your own roblox pet to add to your game! Learn Lua programming, use variables, loops, and events!'
      }
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 13,
        fontFamily: 'Poppins',
        lineHeight: '20px',
        textAlign: 'left',
      }}
    />
  )
}
