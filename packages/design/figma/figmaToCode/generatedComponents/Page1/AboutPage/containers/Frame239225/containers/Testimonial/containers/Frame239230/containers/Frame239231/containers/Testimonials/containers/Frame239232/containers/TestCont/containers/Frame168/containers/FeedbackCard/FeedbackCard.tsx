import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import NameCompany from './containers/NameCompany/NameCompany'

export default function FeedbackCard() {
  return (
    <Wrapper>
      <NameCompany />
      <OmnisTotamMolestiaeDText1 />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='FeedbackCard'
      sx={{
        display: 'grid',
        width: '502px',
        height: '288px',
        color: 'rgba(255, 255, 255, 1)',
        backgroundColor: 'rgba(255, 255, 255, 1)',
        borderRadius: '10px',
        gridAutoFlow: 'row',
        gridGap: '24px',
        paddingLeft: '40px',
        paddingRight: '40px',
        paddingTop: '40px',
        paddingBottom: '40px',
      }}
    >
      {children}
    </Box>
  )
}

const OmnisTotamMolestiaeDText1 = () => {
  return (
    <UsewebText
      text={
        'Omnis totam molestiae delectus nemo alias nesciunt harum et. Nobis dolorum excepturi quod vel. Sunt est qui ab non dolores repellat rem impedit dolores. Ut ea rerum cum eum.'
      }
      sx={{
        width: '100%',
        color: 'rgba(32, 32, 32, 1)',
        fontWeight: 400,
        fontSize: 16,
        fontFamily: 'Poppins',
        lineHeight: '26px',
        textAlign: 'left',
      }}
    />
  )
}
