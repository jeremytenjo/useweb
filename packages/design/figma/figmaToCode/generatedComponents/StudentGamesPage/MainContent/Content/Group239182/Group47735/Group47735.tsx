import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import VuesaxLinearSearchNormal from './VuesaxLinearSearchNormal/VuesaxLinearSearchNormal'

export default function Group47735() {
  return (
    <Wrapper>
      <Rectangle1072 />
      <VuesaxLinearSearchNormal />
      <SearchText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Group47735'
      sx={{
        display: 'grid',
        width: '473px',
        height: '52px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}

const Rectangle1072 = () => {
  return (
    <Box
      data-id='Rectangle1072'
      sx={{
        width: '472px',
        height: '52px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '8px',
      }}
    >
      Rectangle1072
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
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '24px',
        textAlign: 'left',
      }}
    />
  )
}
