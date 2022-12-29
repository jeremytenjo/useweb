import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebButton from '@useweb/ui/Button'
import UsewebText from '@useweb/ui/Text'
import UsewebLink from '@useweb/ui/Link'
import UsewebIconButton from '@useweb/ui/IconButton'

import NotificationsLinkIcon from '../../icons/NotificationsLink/NotificationsLink'

import SettingsPagesTabs from './containers/SettingsPagesTabs/SettingsPagesTabs'
import ExampleForm from './containers/ExampleForm/ExampleForm'

export default function UsewebComponents() {
  return (
    <Wrapper>
      <UsewebButton name='ContactMeButton'>Contact Me</UsewebButton>
      <HomePageLinkText />
      <UsewebLink href={'/notifications'}>
        <UsewebIconButton name='NotificationsLinkIcon'>
          <NotificationsLinkIcon
            sx={{ width: '14px', height: '15px' }}
            viewBox='0 0 14 15'
          />
        </UsewebIconButton>
      </UsewebLink>
      <SettingsPagesTabs />
      <ExampleForm />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='UsewebComponents'
      sx={{
        display: 'grid',
        width: '370px',
        height: '345px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        gridAutoFlow: 'row',
        gridGap: '40px',
        paddingLeft: '10px',
        paddingRight: '10px',
        paddingTop: '10px',
        paddingBottom: '10px',
      }}
    >
      {children}
    </Box>
  )
}

const HomePageLinkText = () => {
  return (
    <UsewebLink href={'/homepage'}>
      <UsewebText
        text={`Home page Link`}
        sx={{
          color: 'rgba(0, 0, 0, 1)',
          fontWeight: 400,
          fontSize: 12,
          fontFamily: 'Inter',
          lineHeight: '14.522727012634277px',
          textAlign: 'left',
        }}
      />
    </UsewebLink>
  )
}
