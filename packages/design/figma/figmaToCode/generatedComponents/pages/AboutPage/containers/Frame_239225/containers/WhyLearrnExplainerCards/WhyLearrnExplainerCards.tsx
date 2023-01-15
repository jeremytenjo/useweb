import React from 'react'
import Box from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'

import Frame_2061 from './containers/Frame_2061/Frame_2061'

export type WhyLearrnExplainerCardsProps = any

export default function WhyLearrnExplainerCards() {
  return (
    <Wrapper>
      <Text
        text={`Why learn with our courses?`}
        sx={{
          color: 'rgba(0, 31, 69, 1)',
          fontWeight: 700,
          fontSize: 38,
          lineHeight: '64px',
          textAlign: 'center',
        }}
      />
      <Frame_2061 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='WhyLearrnExplainerCards'
      sx={{
        display: 'grid',
        alignContent: 'start',
        backgroundColor: 'rgba(245, 245, 245, 1)',
        gridAutoFlow: 'row',
        justifyItems: 'center',
        paddingLeft: '120px',
        paddingRight: '120px',
        paddingTop: '81px',
        paddingBottom: '81px',
      }}
    >
      {children}
    </Box>
  )
}
