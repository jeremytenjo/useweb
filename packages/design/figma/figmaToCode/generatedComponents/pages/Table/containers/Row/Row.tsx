import React from 'react'
import Box from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'

export type RowProps = any

export default function Row() {
  return (
    <Wrapper>
      <Text
        text={`s`}
        sx={{
          color: 'rgba(0, 0, 0, 1)',
          fontWeight: 400,
          fontSize: 12,
          lineHeight: '14.522727012634277px',
          textAlign: 'left',
        }}
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Row'
      sx={{
        display: 'grid',
        backgroundColor: 'rgba(255, 143, 143, 1)',
        gridAutoFlow: 'column',
        gridGap: '10px',
        paddingLeft: '39px',
        paddingRight: '39px',
      }}
    >
      {children}
    </Box>
  )
}
