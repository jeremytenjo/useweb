import React from 'react'
import Box from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'

export type ItemProps = any

export default function Item() {
  return (
    <Wrapper>
      <Text
        text={`Company`}
        sx={{
          color: 'rgba(255, 255, 255, 1)',
          fontWeight: 700,
          fontSize: 18,
          lineHeight: '27px',
          textAlign: 'left',
        }}
      />

      <Text
        text={`Privacy Policy`}
        sx={{
          color: 'rgba(255, 255, 255, 1)',
          fontWeight: 400,
          fontSize: 16,
          lineHeight: '24px',
          textAlign: 'left',
        }}
      />

      <Text
        text={`Terms`}
        sx={{
          color: 'rgba(255, 255, 255, 1)',
          fontWeight: 400,
          fontSize: 16,
          lineHeight: '24px',
          textAlign: 'left',
        }}
      />

      <Text
        text={`About`}
        sx={{
          color: 'rgba(255, 255, 255, 1)',
          fontWeight: 400,
          fontSize: 16,
          lineHeight: '24px',
          textAlign: 'left',
        }}
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Item'
      sx={{
        display: 'grid',
        width: '166px',
        height: '262px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
      }}
    >
      {children}
    </Box>
  )
}
