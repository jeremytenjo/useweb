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
    <UsewebBox data-id='CreatorStats' sx={{}}>
      {children}
    </UsewebBox>
  )
}

const Cpm_2_3Text = () => {
  return <UsewebText text={`CPM: $2.3`} sx={{}} />
}

const MSubscribersText = () => {
  return <UsewebText text={`113M subscribers`} sx={{}} />
}

const MAvgVideoViewsText = () => {
  return <UsewebText text={`30m avg video views`} sx={{}} />
}

const JobsCompletedText = () => {
  return <UsewebText text={`101 jobs completed`} sx={{}} />
}
