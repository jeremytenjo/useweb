import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Frame239195 from './Frame239195/Frame239195'
import CreatorInfo from './CreatorInfo/CreatorInfo'
import Stats from './Stats/Stats'
import Button from './Button/Button'

export default function GameThumb() {
  return (
    <Wrapper>
      <Frame239195 />
      <BloxExtremeText />
      <CreatorInfo />
      <Stats />
      <Button />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='GameThumb'
      sx={{
        display: 'grid',
        width: '155.39px',
        height: '314.7px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '7.387245178222656px',
        gridAutoFlow: 'row',
        gridGap: '6.6485209465026855px',
        paddingLeft: '13.297041893005371px',
        paddingRight: '13.297041893005371px',
        paddingTop: '13.297041893005371px',
        paddingBottom: '13.297041893005371px',
      }}
    >
      {children}
    </Box>
  )
}

const BloxExtremeText = () => {
  return (
    <UsewebText
      text={'The Back-Up Plan'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 700,
        fontSize: 14.999999046325684,
        fontFamily: 'Poppins',
        lineHeight: '17.360027313232422px',
        textAlign: 'left',
      }}
    />
  )
}
