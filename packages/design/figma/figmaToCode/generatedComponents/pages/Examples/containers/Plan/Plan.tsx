import React from 'react'
import Box from '@useweb/ui/Box'

import Header from './containers/Header/Header'
import Cta from './containers/Cta/Cta'
import Included from './containers/Included/Included'

export default function Plan() {
  return (
    <Wrapper>
      <Header />
      <Cta />
      <Line253 />
      <Included />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Plan'
      sx={{
        display: 'grid',
        width: '304.9px',
        height: '380.77px',
        background:
          'linear-gradient(0deg, rgba(3, 61, 134, 1) 0%, rgba(61, 129, 232, 1) 100%)',
        borderRadius: '10.394365310668945px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20.78873062133789px',
        paddingLeft: '34.647884368896484px',
        paddingRight: '34.647884368896484px',
        paddingTop: '34.647884368896484px',
        paddingBottom: '34.647884368896484px',
      }}
    >
      {children}
    </Box>
  )
}

const Line253 = () => {
  return (
    <Box
      data-id='Line253'
      sx={{
        width: '235.61px',
        height: '0px',
        borderWidth: '0.8661971092224121px',
        borderStyle: 'solid',
        borderTop: 'undefinedpx solid rgba(60, 67, 83, 1)',
        borderRight: 'undefinedpx solid rgba(60, 67, 83, 1)',
        borderBottom: 'undefinedpx solid rgba(60, 67, 83, 1)',
        borderLeft: 'undefinedpx solid rgba(60, 67, 83, 1)',
      }}
    >
      Line253
    </Box>
  )
}
