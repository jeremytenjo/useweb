import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Button from './Button/Button'

export default function Frame239183() {
  return (
    <Wrapper>
      <StormTrooperAdventurText />
      <StormTrooperAdventurText />
      <Button />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239183'
      sx={{
        display: 'grid',
        width: '555px',
        height: '373px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '23px',
      }}
    >
      {children}
    </Box>
  )
}

const StormTrooperAdventurText = () => {
  return (
    <UsewebText
      text={'Storm Trooper Adventurer'}
      sx={{
        fontWeight: 700,
        fontSize: 72.61486053466797,
        fontFamily: 'Poppins',
        lineHeight: '77.45585632324219px',
        textAlign: 'left',
      }}
    />
  )
}

const StormTrooperAdventurText = () => {
  return (
    <UsewebText
      text={
        'Storm Trooper Adventurer is a first-person shooter (FPS). The player controls Kyle Katarn from a first-person perspective, with a focus on combat against various creatures and characters from the Star Wars universe.'
      }
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 400,
        fontSize: 20,
        fontFamily: 'Poppins',
        lineHeight: '25.4854736328125px',
        textAlign: 'left',
      }}
    />
  )
}
