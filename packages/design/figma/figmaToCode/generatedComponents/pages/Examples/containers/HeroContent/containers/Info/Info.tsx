import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'
import UsewebButton from '@useweb/ui/Button'

export default function Info() {
  return (
    <Wrapper>
      <TitleText />
      <DescriptionText />
      <UsewebButton name='StartCreatingButton'>Start Creating</UsewebButton>
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox data-id='Info' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const TitleText = () => {
  return <UsewebText text={`Learn to CreateRoblox games`} sx={{}} />
}

const DescriptionText = () => {
  return (
    <UsewebText
      text={`Start your game design journey with interactive and engaging courses. Taught by developers, for developers`}
      sx={{}}
    />
  )
}
