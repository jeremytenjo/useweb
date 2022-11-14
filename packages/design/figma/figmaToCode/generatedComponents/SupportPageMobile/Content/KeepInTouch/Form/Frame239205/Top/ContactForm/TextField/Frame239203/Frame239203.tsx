import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Frame239203() {
  return (
    <Wrapper>
      <NameText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Frame239203'
      sx={{
        display: 'grid',
        width: '100%',
        height: '36.79px',
        borderColor: 'rgba(215, 215, 215, 1)',
        borderWidth: '0.8817545771598816px',
        borderRadius: '7.054036617279053px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '-135.7902069091797px',
        paddingLeft: '17.63509178161621px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '17.63509178161621px',
      }}
    >
      {children}
    </Box>
  )
}

const NameText = () => {
  return (
    <UsewebText
      text={'Email...'}
      sx={{
        color: 'rgba(215, 215, 215, 1)',
        fontWeight: 400,
        fontSize: 12.344564437866211,
        fontFamily: 'Poppins',
        lineHeight: '18.516845703125px',
        textAlign: 'left',
      }}
    />
  )
}
