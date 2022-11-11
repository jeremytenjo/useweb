import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import SettingsDropdown from './SettingsDropdown/SettingsDropdown'
import Form from './Form/Form'

export default function Content() {
  return (
    <Wrapper>
      <SettingsText />
      <SettingsDropdown />
      <Form />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '361px',
        height: '1571.29px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        paddingLeft: '20px',
        paddingRight: '20px',
        paddingTop: '10px',
        paddingBottom: '20px',
      }}
    >
      {children}
    </Box>
  )
}

const SettingsText = () => {
  return (
    <UsewebText
      text={'Settings'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 22,
        textAlign: 'TOP',
        fontFamily: 'Poppins',
        lineHeight: '33px',
      }}
    />
  )
}
