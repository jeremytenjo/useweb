/// <reference types="react" />
import { type StepperProps as MuiStepperProps } from '@mui/material/Stepper';
export type StepperProps = {
    steps: {
        id: string | number;
        content: any;
        onClick?: (props: {
            stepIndex: number;
        }) => any;
        disabled?: boolean;
    }[];
    activeStep: number;
    muiStepperProps?: MuiStepperProps;
    sx?: MuiStepperProps['sx'];
    stepSx?: MuiStepperProps['sx'];
};
/**
 * [API](https://mui.com/material-ui/api/stepper/)
 *
 * [Demo](https://mui.com/material-ui/react-stepper/)
 *
 * @example
 * <Stepper header={{children: 'header'}} content={{children: 'content'}}  />
 */
export default function Stepper(defaultProps: StepperProps): JSX.Element;
