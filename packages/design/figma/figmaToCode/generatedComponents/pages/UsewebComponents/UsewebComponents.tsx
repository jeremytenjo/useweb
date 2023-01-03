import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebButton from '@useweb/ui/Button'
import UsewebText from '@useweb/ui/Text'
import UsewebLink from '@useweb/ui/Link'
import UsewebIconButton from '@useweb/ui/IconButton'
import UsewebAvatar from '@useweb/ui/Avatar'
import UsewebDivider from '@useweb/ui/Divider'
import UsewebRating from '@useweb/ui/Rating'

import NotificationsLinkIcon from '../../icons/NotificationsLink/NotificationsLink'
import CarsModal from '../../components/CarsModal/CarsModal'

import ContainerLink from './containers/ContainerLink/ContainerLink'
import SettingsPagesTabs from './containers/SettingsPagesTabs/SettingsPagesTabs'
import CarsDatePicker from './containers/CarsDatePicker/CarsDatePicker'
import CarsAccordion from './containers/CarsAccordion/CarsAccordion'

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
      <CarsModal />
      <CarsDatePicker />
      <UsewebAvatar src={'https://via.placeholder.com/100'} alt='avatar' />
      <UsewebDivider />
      <CarsAccordion />
      <UsewebRating name='Cars Star Rating' value={5} />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='UsewebComponents'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '538px',
        height: '1028px',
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
