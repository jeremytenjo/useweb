import React from 'react'
import Box from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'

export type CreatorStatsProps = any

export default function CreatorStats() {
  return (
    <Wrapper>
      <Text
        text={`CPM: $2.3`}
        sx={{
          color: 'rgba(4, 15, 5, 1)',
          fontWeight: 400,
          fontSize: 14,
          lineHeight: '21px',
          textAlign: 'left',
        }}
      />

      <Text
        text={`113M subscribers`}
        sx={{
          color: 'rgba(4, 15, 5, 1)',
          fontWeight: 400,
          fontSize: 14,
          lineHeight: '19px',
          textAlign: 'left',
        }}
      />

      <Text
        text={`30m avg video views`}
        sx={{
          color: 'rgba(4, 15, 5, 1)',
          fontWeight: 400,
          fontSize: 14,
          lineHeight: '19px',
          textAlign: 'left',
        }}
      />

      <Text
        text={`101 jobs completed`}
        sx={{
          color: 'rgba(4, 15, 5, 1)',
          fontWeight: 400,
          fontSize: 14,
          lineHeight: '21px',
          textAlign: 'left',
        }}
      />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='CreatorStats'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '139px',
        height: '110px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
    >
      {children}
    </Box>
  )
}
