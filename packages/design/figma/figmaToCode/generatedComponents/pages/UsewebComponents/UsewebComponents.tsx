import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebButton from '@useweb/ui/Button'
import UsewebText from '@useweb/ui/Text'
import UsewebLink from '@useweb/ui/Link'
import UsewebIconButton from '@useweb/ui/IconButton'

import NotificationsLinkIcon from '../../icons/NotificationsLink/NotificationsLink'

import ContainerLink from './containers/ContainerLink/ContainerLink'
import SettingsPagesTabs from './containers/SettingsPagesTabs/SettingsPagesTabs'
import Modal from './containers/Modal/Modal'
import DatePicker from './containers/DatePicker/DatePicker'
import Avatar from './containers/Avatar/Avatar'
import Divider from './containers/Divider/Divider'
import Accordion from './containers/Accordion/Accordion'
import Rating from './containers/Rating/Rating'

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
      <ContainerLink />
      <SettingsPagesTabs />
      <Modal />
      <DatePicker />
      <Avatar />
      <Divider />
      <Accordion />
      <Rating />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='UsewebComponents'
      sx={{
        display: 'grid',
        width: '370px',
        height: '753px',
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
    </UsewebBox>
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
