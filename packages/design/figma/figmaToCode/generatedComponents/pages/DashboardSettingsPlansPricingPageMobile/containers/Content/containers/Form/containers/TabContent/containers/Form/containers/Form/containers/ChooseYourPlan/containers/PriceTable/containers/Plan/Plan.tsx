import React from 'react'
import Box from '@useweb/ui/Box'

import Frame42913 from './containers/Frame42913/Frame42913'
import Frame42920 from './containers/Frame42920/Frame42920'
import Frame42921 from './containers/Frame42921/Frame42921'

export default function Plan() {
  return (
    <Wrapper>
      <Frame42913 />
      <Frame42920 />
      <Line253 />
      <Frame42921 />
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
        height: '459.28px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '10.394365310668945px',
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
        borderTop: 'undefinedpx solid rgba(231, 234, 238, 1)',
        borderRight: 'undefinedpx solid rgba(231, 234, 238, 1)',
        borderBottom: 'undefinedpx solid rgba(231, 234, 238, 1)',
        borderLeft: 'undefinedpx solid rgba(231, 234, 238, 1)',
      }}
    >
      Line253
    </Box>
  )
}
