import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function Body() {
  return (
    <Wrapper>
      <ThisIsPlaceHolderTexText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Body'
      sx={{
        display: 'grid',
        width: '552px',
        height: '124px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        alignItems: 'center',
        alignContent: 'center',
        paddingBottom: '24px',
      }}
    >
      {children}
    </Box>
  )
}

const ThisIsPlaceHolderTexText = () => {
  return (
    <UsewebText
      text={
        'This is place holder text. The basic dialog for modals should contain only valuable and relevant information. Simplify dialogs by removing unecessary elements or content that does not support user tasks. If you find the number of required elements for your design are making the dialog excessively large, then try a different design solution.'
      }
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Poppins',
        lineHeight: '20px',
        textAlign: 'left',
      }}
    />
  )
}
