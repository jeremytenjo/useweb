import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

import NameCompany from './containers/NameCompany/NameCompany'

export type FeedbackCardProps = any

export default function FeedbackCard() {
  return (
    <Wrapper>
      <NameCompany />
      <OmnisTotamMolestiaeDText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
      data-id='FeedbackCard'
      sx={{
        display: 'grid',
        alignContent: 'start',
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
    </UsewebBox>
  )
}

const OmnisTotamMolestiaeDText = () => {
  return (
    <UsewebText
      text={`Omnis totam molestiae delectus nemo alias nesciunt harum et. Nobis dolorum excepturi quod vel. Sunt est qui ab non dolores repellat rem impedit dolores. Ut ea rerum cum eum.`}
      sx={{
        width: '100%',
        color: 'rgba(32, 32, 32, 1)',
        fontWeight: 400,
        fontSize: 16,
        lineHeight: '26px',
        textAlign: 'left',
      }}
    />
  )
}
