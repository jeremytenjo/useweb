import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import VuesaxBoldTickCircle from './containers/VuesaxBoldTickCircle/VuesaxBoldTickCircle'

export default function Placeholder() {
  return (
    <Wrapper>
      <Placeholder0Text />
      <VuesaxBoldTickCircle />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Placeholder'
      sx={{
        display: 'grid',
        width: '100%',
        height: '44px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderTop: 'undefinedpx solid rgba(100, 198, 97, 1)',
        borderRight: 'undefinedpx solid rgba(100, 198, 97, 1)',
        borderBottom: 'undefinedpx solid rgba(100, 198, 97, 1)',
        borderLeft: 'undefinedpx solid rgba(100, 198, 97, 1)',
        borderRadius: '8px',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
        paddingLeft: '14px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '14px',
      }}
    >
      {children}
    </Box>
  )
}

const Placeholder0Text = () => {
  return (
    <UsewebText
      text={'hola@soytian.tech'}
      sx={{
        color: 'rgba(144, 144, 144, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Gotham',
        lineHeight: '14px',
        textAlign: 'left',
      }}
    />
  )
}
