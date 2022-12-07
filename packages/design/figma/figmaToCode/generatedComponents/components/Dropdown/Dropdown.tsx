import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import RightCarotIcon from '../../icons/RightCarot/RightCarot'

export default function Dropdown() {
  return (
    <Wrapper>
      <Dropdown0Text />
      <RightCarotIcon
        sx={{
          width: '3.55px',
          height: '7.92px',
          borderWidth: '0.7500001192092896px',
          borderStyle: 'solid',
          borderColor: 'rgba(41, 41, 41, 1)',
        }}
        viewBox='0 0 3.5487060546875 7.919921875'
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Dropdown'
      sx={{
        display: 'grid',
        width: '151px',
        height: '34px',
        color: 'rgba(134, 219, 255, 1)',
        backgroundColor: 'rgba(134, 219, 255, 1)',
        borderWidth: '0.5px',
        borderStyle: 'solid',
        borderColor: 'rgba(230, 230, 230, 1)',
        borderRadius: '5px',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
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

const Dropdown0Text = () => {
  return (
    <UsewebText
      text={'Dropdown'}
      sx={{
        color: 'rgba(41, 41, 41, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Gotham',
        lineHeight: '14px',
        textAlign: 'left',
      }}
    />
  )
}
