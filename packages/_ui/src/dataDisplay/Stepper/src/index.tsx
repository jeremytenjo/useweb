import React from 'react'
import MuiStepper, { type StepperProps as MuiStepperProps } from '@mui/material/Stepper'
import Step from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import Text from '@useweb/ui/Text'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type StepperProps = {
  steps: {
    label: string
  }[]
  activeStep: number
  muiStepperProps?: MuiStepperProps
  sx?: MuiStepperProps['sx']
}

/**
 * [API](https://mui.com/material-ui/api/stepper/)
 *
 * [Demo](https://mui.com/material-ui/react-stepper/)
 *
 * @example
 * <Stepper header={{children: 'header'}} content={{children: 'content'}}  />
 */
export default function Stepper(defaultProps: StepperProps) {
  const { props, themeStyleOverrides } = useComponentUiTheme<StepperProps>({
    defaultProps,
    componentName: 'Stepper',
  })

  return (
    <MuiStepper
      activeStep={props.activeStep}
      {...(props.muiStepperProps || {})}
      sx={{
        ...(themeStyleOverrides as any),
        ...(props.muiStepperProps?.sx || {}),
        ...(props.sx || {}),
      }}
    >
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
