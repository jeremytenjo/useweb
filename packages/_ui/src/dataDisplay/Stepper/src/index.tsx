import React from 'react'
import MuiStepper, { type StepperProps as MuiStepperProps } from '@mui/material/Stepper'
import Step from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import Text from '@useweb/ui/Text'

export type StepperProps = {
  steps: {
    label: string
  }[]
  activeStep: number
  muiStepperProps?: MuiStepperProps
}

/**
 * [API](https://mui.com/material-ui/api/stepper/)
 *
 * [Demo](https://mui.com/material-ui/react-stepper/)
 *
 * @example
 * <Stepper header={{children: 'header'}} content={{children: 'content'}}  />
 */
export default function Stepper(props: StepperProps) {
  // TODO add useComponentUiTheme like TextField/src/index
  return (
    <MuiStepper activeStep={props.activeStep}>
      {props.steps.map((step) => {
        const stepProps: { completed?: boolean } = {}
        const labelProps: {
          optional?: React.ReactNode
        } = {}

        return (
          <Step key={step.label} {...stepProps}>
            <StepLabel {...labelProps}>
              <Text
                text={step.label}
                tag='p'
                sx={{
                  color: 'neutral.100',
                }}
              />
            </StepLabel>
          </Step>
        )
      })}
    </MuiStepper>
  )
}
