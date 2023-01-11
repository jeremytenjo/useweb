import React from 'react'
import Box from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'

export type NavigationProps = any

export default function Navigation() {
  return (
    <Wrapper>
      <Text
        text={`Home`}
        sx={{
          color: 'rgba(255, 255, 255, 1)',
          fontWeight: 500,
          fontSize: 16,
          lineHeight: '24px',
          textAlign: 'center',
        }}
      />

      <Text
        text={`About`}
        sx={{
          color: 'rgba(255, 255, 255, 1)',
          fontWeight: 500,
          fontSize: 16,
          lineHeight: '24px',
          textAlign: 'center',
        }}
      />

      <Text
        text={`Student Games`}
        sx={{
          color: 'rgba(255, 255, 255, 1)',
          fontWeight: 500,
          fontSize: 16,
          lineHeight: '24px',
          textAlign: 'center',
        }}
      />

      <Text
        text={`Pricing`}
        sx={{
          color: 'rgba(255, 255, 255, 1)',
          fontWeight: 500,
          fontSize: 16,
          lineHeight: '24px',
          textAlign: 'center',
        }}
      />

      <Text
        text={`Support`}
        sx={{
          color: 'rgba(255, 255, 255, 1)',
          fontWeight: 500,
          fontSize: 16,
          lineHeight: '24px',
          textAlign: 'center',
        }}
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Navigation'
      sx={{
        display: 'grid',
        width: '424px',
        height: '24px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'column',
        gridGap: '20px',
        alignItems: 'center',
        alignContent: 'center',
      }}
    >
      {children}
    </Box>
  )
}
