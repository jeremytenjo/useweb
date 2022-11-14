import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function VariantGradientSizeMobile() {
  return (
    <Wrapper>
      <LabelText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='VariantGradientSizeMobile'
      sx={{
        borderRadius: '6.409999847412109px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '8px',
        paddingLeft: '16px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '16px',
      }}
    >
      {children}
    </Box>
  )
}

const LabelText = () => {
  return (
    <UsewebText
      text={'Button'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 14,
        fontFamily: 'Fira Sans',
        lineHeight: '20px',
        textAlign: 'left',
      }}
    />
  )
}
