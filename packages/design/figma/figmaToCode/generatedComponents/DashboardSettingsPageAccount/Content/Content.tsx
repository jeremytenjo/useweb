import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './Header/Header'
import TabsSettings from './TabsSettings/TabsSettings'
import TabContent from './TabContent/TabContent'

export default function Content() {
  return (
    <Wrapper>
      <Header />
      <TabsSettings />
      <TabContent />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        width: '100%',
        height: '1096px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '40px',
        paddingLeft: '40px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '20px',
      }}
    >
      {children}
    </Box>
  )
}
