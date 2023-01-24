import React from 'react'
import MuiChip, { type ChipProps as MuiChipProps } from '@mui/material/Chip'

export type ChipProps = MuiChipProps
/**
 * [API](https://mui.com/material-ui/api/chip/)
 *
 * [Demo](https://mui.com/material-ui/react-chip/)
 *
 * @example
 * <Chip>Hello</Chip>
 */
export default function Chip(props: ChipProps) {
  return <MuiChip {...props} />
}
