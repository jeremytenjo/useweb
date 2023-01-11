import React from 'react'
import Form from '@useweb/ui/Form'

import TabContent from './containers/TabContent/TabContent'

export type PlanFormProps = any

export default function PlanForm() {
  return (
    <Wrapper>
      <TabContent />
    </Wrapper>
  )
}

const Wrapper = ({ children }) => {
  return (
    <Form
      data-id='PlanForm'
      sx={{
        display: 'grid',
        alignContent: 'start',
        width: '100%',
        height: '1468.12px',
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
