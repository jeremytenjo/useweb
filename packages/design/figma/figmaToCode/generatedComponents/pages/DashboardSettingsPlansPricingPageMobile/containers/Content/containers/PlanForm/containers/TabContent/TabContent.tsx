import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './containers/Header/Header'
import PForm from './containers/PForm/PForm'

export type TabContentProps = any

export default function TabContent() {
  return (
    <Wrapper>
      <Header />
      <PForm />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='TabContent'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '100%',
        height: '1468.12px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        paddingBottom: '17.238162994384766px',
      }}
    >
      {children}
    </Box>
  )
}
