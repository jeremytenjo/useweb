import React from 'react'
import Box from '@useweb/ui/Box'
import Text from '@useweb/ui/Text'
import UsewebSelect from '@useweb/ui/Select'

import PlanForm from './containers/PlanForm/PlanForm'

export type ContentProps = any

export default function Content() {
  return (
    <Wrapper>
      <Text
        text={`Settings`}
        sx={{
          color: 'rgba(255, 255, 255, 1)',
          fontWeight: 700,
          fontSize: 22,
          lineHeight: '33px',
          textAlign: 'left',
        }}
      />
      <UsewebSelect name='' label='' options={[{ value: 'option', label: 'Option 1' }]} />
      <PlanForm />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Box
      data-id='Content'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '100%',
        height: '1593.71px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
        paddingLeft: '20px',
        paddingRight: '20px',
        paddingTop: '10px',
        paddingBottom: '20px',
      }}
    >
      {children}
    </Box>
  )
}
