import React from 'react'
import Form from '@useweb/ui/Form'

import CreatorSearchTextfield from './containers/CreatorSearchTextfield/CreatorSearchTextfield'

export default function ExampleForm() {
  return (
    <Wrapper>
      <CreatorSearchTextfield />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Form
      data-id='ExampleForm'
      sx={{
        display: 'grid',
        width: '238.2px',
        height: '36px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '10px',
      }}
      onSubmit={(formProps) => console.log(formProps)}
    >
      {children}
    </Form>
  )
}
