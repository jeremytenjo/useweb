import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import VuesaxLinearSearchNormal from './VuesaxLinearSearchNormal/VuesaxLinearSearchNormal'

export default function Frame47735() {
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
      data-id='Frame47735'
      sx={{
        display: 'grid',
        width: '319px',
        height: '41px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '8px',
        gridAutoFlow: 'column',
        gridGap: '22px',
        paddingLeft: '10px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '10px',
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
        color: 'rgba(173, 167, 167, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '21px',
        textAlign: 'left',
      }}
    />
  )
}
