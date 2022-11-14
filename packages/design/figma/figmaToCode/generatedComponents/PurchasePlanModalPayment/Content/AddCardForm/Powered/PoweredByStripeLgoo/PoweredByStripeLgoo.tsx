import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import VectorIcon from './Vector/Vector'

export default function PoweredByStripeLgoo() {
  return (
    <Wrapper>
      <PoweredByText />
      <VectorIcon
        sx={{ width: '46px', height: '19.18px', color: 'rgba(255, 255, 255, 1)' }}
        viewBox='0 0 46 19.18310546875'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='PoweredByStripeLgoo'
      sx={{
        display: 'grid',
        width: '142px',
        height: '43px',
        borderRadius: '9px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '5px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '10px',
        paddingRight: '10px',
      }}
    >
      {children}
    </Box>
  )
}

const PoweredByText = () => {
  return (
    <UsewebText
      text={'Powered by'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 12,
        fontFamily: 'Poppins',
        lineHeight: '24px',
        textAlign: 'left',
      }}
    />
  )
}
