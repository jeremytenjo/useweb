import React from 'react'
import UsewebBox from '@useweb/ui/Box'

import Header from './containers/Header/Header'
import Labels from './containers/Labels/Labels'
import Footer from './containers/Footer/Footer'

export type FeedbackProps = any

export default function Feedback() {
  return (
    <Wrapper>
      <Header />
      <Labels />
      <Footer />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='Feedback'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '317.62px',
        height: '203px',
        color: 'rgba(243, 243, 243, 1)',
        backgroundColor: 'rgba(243, 243, 243, 0.9)',
        borderRadius: '16px',
        gridAutoFlow: 'row',
        gridGap: '2px',
        paddingLeft: '16px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '16px',
        backdropFilter: 'blur(2px)',
      }}
    >
      {children}
    </UsewebBox>
  )
}
