import type React from 'react'
import Text from '@useweb/ui/Text'
import { useComponentUiTheme } from '@useweb/ui-theme'
import Step from '@mui/material/Step'
import StepLabel from '@mui/material/StepLabel'
import MuiStepper, { type StepperProps as MuiStepperProps } from '@mui/material/Stepper'

export type StepperProps = {
  steps: {
    id: string | number
    content: any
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

        const isActive = stepIndex === props.activeStep

        return (
          <Step
            data-id='Stepper'
            data-active={String(Boolean(isActive))}
            key={step.id}
            {...stepProps}
            sx={{
              cursor: step?.onClick ? 'pointer' : 'default',
              pointerEvents: step?.disabled ? 'none' : 'auto',
              userSelect: 'none',
              ...(props.stepSx || {}),
            }}
            onClick={() => {
              return (
                step?.onClick &&
                step?.onClick({
                  stepIndex,
                })
              )
            }}
          >
            <StepLabel {...labelProps}>
              {typeof step.content === 'string' ? (
                <Text text={step.content} tag='p' data-id='Stepper_label' />
              ) : (
                step.content
              )}
            </StepLabel>
          </Step>
        )
      })}
    </MuiStepper>
  )
}
