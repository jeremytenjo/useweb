import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './containers/Header/Header'
import Table from './containers/Table/Table'
import Footer from './containers/Footer/Footer'

export default function Content() {
  return (
    <Wrapper>
      <Header />
      <Table />
      <Footer />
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
        height: '1112px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        justifyContent: 'center',
        alignContent: 'start',
      }}
    >
      {children}
    </Box>
  )
}
