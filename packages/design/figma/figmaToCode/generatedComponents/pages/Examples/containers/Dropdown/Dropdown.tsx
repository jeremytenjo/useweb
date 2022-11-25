import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import VectorIcon from '../../../../icons/Vector/Vector'

export default function Dropdown() {
  return (
    <Wrapper>
      <LabelText />
      <VectorIcon
        sx={{
          width: '10.06px',
          height: '5.03px',
          borderWidth: '1.6759357452392578px',
          borderStyle: 'solid',
          borderTop: 'undefinedpx solid rgba(255, 255, 255, 1)',
          borderRight: 'undefinedpx solid rgba(255, 255, 255, 1)',
          borderBottom: 'undefinedpx solid rgba(255, 255, 255, 1)',
          borderLeft: 'undefinedpx solid rgba(255, 255, 255, 1)',
        }}
        viewBox='0 0 10.05560302734375 5.02783203125'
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
        width: '100%',
        height: '42.59px',
        background:
          'linear-gradient(0deg, rgba(0, 56, 125, 1) 0%, rgba(0, 56, 125, 0) 100%)',
        borderRadius: '6.703742980957031px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        alignItems: 'center',
        alignContent: 'center',
        justifyContent: 'space-between',
        paddingLeft: '20px',
        paddingTop: '0px',
        paddingBottom: '0px',
        paddingRight: '20px',
      }}
    >
      {children}
    </Box>
  )
}

const LabelText = () => {
  return (
    <UsewebText
      text={'Plans & Pricing'}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 500,
        fontSize: 15,
        fontFamily: 'Fira Sans',
        lineHeight: '16.759357452392578px',
        textAlign: 'left',
      }}
    />
  )
}
