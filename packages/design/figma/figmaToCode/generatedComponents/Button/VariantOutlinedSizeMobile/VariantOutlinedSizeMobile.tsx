import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function VariantOutlinedSizeMobile() {
  return (
    <Wrapper>
      <ButtonText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='VariantOutlinedSizeMobile'
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        borderColor: 'rgba(0, 31, 69, 1)',
        borderWidth: '1px',
        borderRadius: '6.409999847412109px',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '25px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '25px',
      }}
    >
      {children}
    </Box>
  )
}

const ButtonText = () => {
  return (
    <UsewebText
      text={'Button'}
      sx={{
        color: 'rgba(0, 31, 69, 1)',
        fontWeight: 500,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '24px',
        textAlign: 'left',
      }}
    />
  )
}
