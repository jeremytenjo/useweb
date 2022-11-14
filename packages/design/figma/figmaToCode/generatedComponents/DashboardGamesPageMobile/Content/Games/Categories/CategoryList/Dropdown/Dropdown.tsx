import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import Icon from './Icon/Icon'

export default function Dropdown() {
  return (
    <Wrapper>
      <LabelText />
      <Icon />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Dropdown'
      sx={{
        display: 'grid',
        width: '103.6px',
        height: '30.41px',
        background:
          'linear-gradient(0deg, rgba(0, 56, 125, 1) 0%, rgba(0, 56, 125, 0) 100%)',
        borderRadius: '8px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '8px',
        paddingLeft: '16px',
        paddingRight: '16px',
        paddingTop: '8px',
        paddingBottom: '8px',
      }}
    >
      {children}
    </Box>
  )
}

const LabelText = () => {
  return (
    <UsewebText
      text={'Difficulty'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 13,
        fontFamily: 'Fira Sans',
        lineHeight: '16.759357452392578px',
        textAlign: 'left',
      }}
    />
  )
}
