import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Search0 from './containers/Search/Search'

export default function Search() {
  return (
    <Wrapper>
      <Search0 />
      <TextText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Search'
      sx={{
        display: 'grid',
        position: 'relative',
        overflow: 'hidden',
        width: '161px',
        height: '28px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 0.81)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderTop: 'undefinedpx solid rgba(0, 0, 0, 1)',
        borderRight: 'undefinedpx solid rgba(0, 0, 0, 1)',
        borderBottom: 'undefinedpx solid rgba(0, 0, 0, 1)',
        borderLeft: 'undefinedpx solid rgba(0, 0, 0, 1)',
        borderRadius: '8px',
        gridAutoFlow: 'column',
        gridGap: '4px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '6px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '6px',
      }}
    >
      {children}
    </Box>
  )
}

const TextText = () => {
  return (
    <UsewebText
      text={'Search'}
      sx={{
        color: 'rgba(0, 0, 0, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Inter',
        lineHeight: '20px',
        textAlign: 'left',
      }}
    />
  )
}
