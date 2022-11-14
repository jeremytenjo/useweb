import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function VariantDisabledSizeMobile() {
  return (
    <Wrapper>
      <ButtonText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='VariantDisabledSizeMobile'
      sx={{
        color: 'rgba(215, 215, 215, 1)',
        borderRadius: '6.409999847412109px',
        backgroundColor: 'rgba(215, 215, 215, 1)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        paddingLeft: '69px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '69px',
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
