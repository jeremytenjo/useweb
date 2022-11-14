import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import VuesaxLinearSearchNormal from './VuesaxLinearSearchNormal/VuesaxLinearSearchNormal'

export default function Frame239211() {
  return (
    <Wrapper>
      <VuesaxLinearSearchNormal />
      <SearchText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239211'
      sx={{
        display: 'grid',
        width: '83.17px',
        height: '21px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}

const SearchText = () => {
  return (
    <UsewebText
      text={'Search'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '21px',
        textAlign: 'left',
      }}
    />
  )
}
