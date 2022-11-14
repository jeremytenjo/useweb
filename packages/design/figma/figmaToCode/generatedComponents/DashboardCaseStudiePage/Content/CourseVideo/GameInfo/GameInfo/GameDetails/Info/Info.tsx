import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Info() {
  return (
    <Wrapper>
      <CreateYourOwnRobloxPText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Info'
      sx={{
        display: 'grid',
        width: '100%',
        height: '344.54px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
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
        'Create your own roblox pet to add to your game! Learn Lua programming, use variables, loops, and events! Create your own roblox pet to add to your game! Learn Lua programming, use variables, loops, and events! Create your own roblox pet to add to your game! Learn Lua programming, use variables, loops, and events! Create your own roblox pet to add to your game! Learn Lua programming, use variables, loops, and events! Create your own roblox pet to add to your game! Learn Lua programming, use variables, loops, and events! Create your own roblox pet to add to your game! Learn Lua programming, use variables, loops, and events!'
      }
      sx={{
        width: '100%',
        color: 'rgba(215, 215, 215, 1)',
        fontWeight: 400,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '25px',
        textAlign: 'left',
      }}
    />
  )
}
