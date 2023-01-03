import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'
import UsewebButton from '@useweb/ui/Button'

export default function Info() {
  return (
    <Wrapper>
      <WelcomeToSplitBrickEText />
      <UsewebButton name='Button'>Start Creating</UsewebButton>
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

const WelcomeToSplitBrickEText = () => {
  return (
    <UsewebText
      text={`Welcome to SplitBrick, enhance your skills with best Online coursesYou can start and finish one of these popular courses in under a day  for free! Check out the list below.. Take the course for freeNeque convallis a cras semper auctor. Libero id faucibus nisl tincidunt egetnvallis a cras semper auctonvallis a cras semper aucto. Neque convallis a cras semper auctor. Liberoe convallis a cras semper atincidunt egetnval`}
      sx={{}}
    />
  )
}
