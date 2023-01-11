import React from 'react'
import Form from '@useweb/ui/Form'

import ChildForm from './containers/ChildForm/ChildForm'

export type PFormProps = any

export default function PForm() {
  return (
    <Wrapper>
      <ChildForm />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Form
      data-id='PForm'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '100%',
        height: '1395.89px',
        backgroundColor: 'rgba(0, 0, 0, 0)',
        gridAutoFlow: 'row',
        gridGap: '17.238162994384766px',
      }}
      onSubmit={(formProps) => console.log(formProps)}
    >
      {children}
    </Form>
  )
}
