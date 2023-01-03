import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'

export default function CreatorStats() {
  return (
    <Wrapper>
      <Cpm_2_3Text />
      <MSubscribersText />
      <MAvgVideoViewsText />
      <JobsCompletedText />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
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
    </UsewebBox>
  )
}

const Cpm_2_3Text = () => {
  return (
    <UsewebText
      text={`CPM: $2.3`}
      sx={{
        color: 'rgba(4, 15, 5, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Gilroy-Bold',
        lineHeight: '21px',
        textAlign: 'left',
      }}
    />
  )
}

const MSubscribersText = () => {
  return (
    <UsewebText
      text={`113M subscribers`}
      sx={{
        color: 'rgba(4, 15, 5, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Gilroy-Regular',
        lineHeight: '19px',
        textAlign: 'left',
      }}
    />
  )
}

const MAvgVideoViewsText = () => {
  return (
    <UsewebText
      text={`30m avg video views`}
      sx={{
        color: 'rgba(4, 15, 5, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Gilroy-Regular',
        lineHeight: '19px',
        textAlign: 'left',
      }}
    />
  )
}

const JobsCompletedText = () => {
  return (
    <UsewebText
      text={`101 jobs completed`}
      sx={{
        color: 'rgba(4, 15, 5, 1)',
        fontWeight: 400,
        fontSize: 14,
        fontFamily: 'Inter',
        lineHeight: '21px',
        textAlign: 'left',
      }}
    />
  )
}
