import React from 'react'
import UsewebBox from '@useweb/ui/Box'
import UsewebText from '@useweb/ui/Text'
import UsewebSelect from '@useweb/ui/Select'

import Form from './containers/Form/Form'

export type ContentProps = any

export default function Content() {
  return (
    <Wrapper>
      <SettingsText />
      <UsewebSelect name='' label='' options={[{ value: 'option', label: 'Option 1' }]} />
      <Form />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <UsewebBox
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
    </UsewebBox>
  )
}

const SettingsText = () => {
  return (
    <UsewebText
      text={`Settings`}
      sx={{
        color: 'rgba(255, 255, 255, 1)',
        fontWeight: 700,
        fontSize: 22,
        lineHeight: '33px',
        textAlign: 'left',
      }}
    />
  )
}
