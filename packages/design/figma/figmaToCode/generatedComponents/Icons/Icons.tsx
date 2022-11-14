import React from 'react'
import Box from '@useweb/ui/Box'

import IconHome from './IconHome/IconHome'
import IconSettings from './IconSettings/IconSettings'
import IconLeaderboard from './IconLeaderboard/IconLeaderboard'
import IconChat from './IconChat/IconChat'
import IconLogout from './IconLogout/IconLogout'
import IconCheckmark from './IconCheckmark/IconCheckmark'
import IconArrowUp from './IconArrowUp/IconArrowUp'
import IconCash from './IconCash/IconCash'
import IconGame from './IconGame/IconGame'
import IconCloseRound from './IconCloseRound/IconCloseRound'
import IconTwitter from './IconTwitter/IconTwitter'
import IconInstagram from './IconInstagram/IconInstagram'
import IconDiscord from './IconDiscord/IconDiscord'
import IconRoblox from './IconRoblox/IconRoblox'
import IconBulb from './IconBulb/IconBulb'
import IconArrowNextPrev from './IconArrowNextPrev/IconArrowNextPrev'
import IconHow from './IconHow/IconHow'
import IconChevron from './IconChevron/IconChevron'

export default function Icons() {
  return (
    <Wrapper>
      <IconHome />
      <IconSettings />
      <IconLeaderboard />
      <IconChat />
      <IconLogout />
      <IconCheckmark />
      <IconArrowUp />
      <IconCash />
      <IconGame />
      <IconCloseRound />
      <IconTwitter />
      <IconInstagram />
      <IconDiscord />
      <IconRoblox />
      <IconBulb />
      <IconArrowNextPrev />
      <IconHow />
      <IconChevron />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Icons'
      sx={{
        display: 'grid',
        width: '830.74px',
        height: '55px',
        background:
          'linear-gradient(0deg, rgba(3, 61, 134, 1) 0%, rgba(61, 129, 232, 1) 100%)',
        borderRadius: '11px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '26px',
        alignItems: 'end',
        alignContent: 'end',
        paddingLeft: '30px',
        paddingRight: '30px',
        paddingTop: '16px',
        paddingBottom: '16px',
      }}
    >
      {children}
    </Box>
  )
}
