import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Video from './Video/Video'
import Button from './Button/Button'

export default function Cta() {
  return (
    <Wrapper>
      <Video />
      <EhyaClassIsASoftText />
      <Button />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Cta'
      sx={{
        display: 'grid',
        width: '323.2px',
        height: '578px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}

const EhyaClassIsASoftText = () => {
  return (
    <UsewebText
      text={
        'You can start and finish one of these popular courses in under a day  for free! Check out the list below.. Take the course for freeNeque convallis a cras semper auctor. Libero id faucibus nisl tincidunt egetnvallis a cras semper auctonvallis a cras semper aucto. Neque convallis a cras semper auctor. Liberoe convallis a cras semper atincidunt egetnval'
      }
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 15,
        fontFamily: 'Open Sans',
        lineHeight: '23.423215866088867px',
        textAlign: 'left',
      }}
    />
  )
}
