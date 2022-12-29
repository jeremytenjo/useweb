import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'
import UsewebLink from '@useweb/ui/Link'

import ContactMeButton from './containers/ContactMeButton/ContactMeButton'
import SettingsPagesTabs from './containers/SettingsPagesTabs/SettingsPagesTabs'
import ExampleForm from './containers/ExampleForm/ExampleForm'

export default function UsewebComponents() {
  return (
    <Wrapper>
      <ContactMeButton />
      <HomePageLinkText />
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
        height: '244px',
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
