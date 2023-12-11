import React from 'react'
import MuiCircularProgress, {
  type CircularProgressProps as MuiCircularProgressProps,
} from '@mui/material/CircularProgress'

export type CircularProgressProps = MuiCircularProgressProps

/**
 * [API](https://mui.com/material-ui/api/circular-progress/)
 *
 * [Demo](https://mui.com/material-ui/react-circular-progress/)
 *
 * @example
 * <CircularProgress open={open} onClose={closeCircularProgress}>Hello</CircularProgress>
 */
export default function CircularProgress(props: CircularProgressProps) {
  return <MuiCircularProgress {...props} />
}
