import React from 'react'
import MuiStepper, { type StepperProps as MuiStepperProps } from '@mui/material/Stepper'
import Step from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import Text from '@useweb/ui/Text'
import { useComponentUiTheme } from '@useweb/ui-theme'

export type StepperProps = {
  steps: {
    label: string
    onClick?: (props: { stepIndex: number }) => any
    disabled?: boolean
  }[]
  activeStep: number
  muiStepperProps?: MuiStepperProps
  sx?: MuiStepperProps['sx']
  stepSx?: MuiStepperProps['sx']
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
        '.MuiStep-root:first-of-type': {
          pl: 0,
        },
        '.MuiStep-root:last-of-type': {
          pr: 0,
        },
        ...(themeStyleOverrides as any),
        ...(props.muiStepperProps?.sx || {}),
        ...(props.sx || {}),
      }}
    >
      {props.steps.map((step, stepIndex) => {
        const stepProps: { completed?: boolean } = {}
        const labelProps: {
          optional?: React.ReactNode
        } = {}

        return (
          <Step
            data-id='Stepper'
            key={step.label}
            {...stepProps}
            sx={{
              cursor: step?.onClick ? 'pointer' : 'default',
              pointerEvents: step?.disabled ? 'none' : 'auto',
              userSelect: 'none',
              ...(props.stepSx || {}),
            }}
            onClick={() =>
              step?.onClick &&
              step?.onClick({
                stepIndex,
              })
            }
          >
            <StepLabel {...labelProps}>
              <Text text={step.label} tag='p' data-id='Stepper_label' />
            </StepLabel>
          </Step>
        )
      })}
    </MuiStepper>
  )
}
