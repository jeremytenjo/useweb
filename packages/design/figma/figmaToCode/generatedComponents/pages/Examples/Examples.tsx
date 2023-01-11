import React from 'react'
import Box from '@useweb/ui/Box'
import UsewebSelect from '@useweb/ui/Select'

import Feedback from './containers/Feedback/Feedback'
import Plan from './containers/Plan/Plan'
import List from './containers/List/List'
import HeroContent from './containers/HeroContent/HeroContent'
import Rectanges from './containers/Rectanges/Rectanges'

export type ExamplesProps = any

export default function Examples() {
  return (
    <Wrapper>
      <Feedback />
      <UsewebSelect name='' label='' options={[{ value: 'option', label: 'Option 1' }]} />
      <Plan />
      <List />
      <HeroContent />
      <Rectanges />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Examples'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '1440px',
        height: '1433.87px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '20px',
      }}
    >
      {children}
    </Box>
  )
}
