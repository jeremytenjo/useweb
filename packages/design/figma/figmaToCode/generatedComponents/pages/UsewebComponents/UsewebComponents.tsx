import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebButton from '@useweb/ui/Button'
import UsewebText from '@useweb/ui/Text'
import UsewebLink from '@useweb/ui/Link'
import UsewebIconButton from '@useweb/ui/IconButton'
import UsewebDatePicker from '@useweb/ui/DatePicker'
import UsewebAvatar from '@useweb/ui/Avatar'
import UsewebDivider from '@useweb/ui/Divider'
import UsewebRating from '@useweb/ui/Rating'

import NotificationsLinkIcon from '../../icons/NotificationsLink/NotificationsLink'
import CarsModal from '../../components/CarsModal/CarsModal'

import ContainerLink from './containers/ContainerLink/ContainerLink'
import SettingsPagesTabs from './containers/SettingsPagesTabs/SettingsPagesTabs'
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
      <UsewebAvatar
        src={
          'https://s3-alpha-sig.figma.com/img/0942/5ec2/e6131521ba10f7245419f3e5788d7de6?Expires=1673827200&Signature=Tv9rKWKSbvdFKKRb3OSYFnd9LBaQbLqmiTSl5xsZkR0s7lPC5b4mKBKcwpXaM5yMGywzSA7d-yKp2AW8fLeLXvjEWu~lbZvd~dWZqJ7OA7O-h5J~AOcPZi7QRri8kCTt~LkJ4WC~Q7~61dwoA~R2WwBTJemD580iehpbzmmWtJ4mHJYV~MomHjEEczS2V-wqt2n7HJ2hMv~LByxlc1uKBHQOCC-lpzCD~YeLZhkcmjWLkVvl3Z63TKgrM4o7Q2WDXXPaB7aS-bfqWEQEMZsHq9pRcK-tukTfMEYV8YWIpAd9uoFWevPxbGJbj1RpdLehyGCc7WMC-in6l19ZUYBQhQ__&Key-Pair-Id=APKAQ4GOSFWCVNEHN3O4'
        }
        alt='avatar'
      />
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
