import React from 'react';
import MuiDivider, {
  type DividerProps as MuiDividerProps,
} from '@mui/material/Divider';

export type DividerProps = MuiDividerProps;

/**
 * [API](https://mui.com/material-ui/api/divider/)
 *
 * [Demo](https://mui.com/material-ui/react-divider/)
 *
 * @example
 * <Divider />
 */
export default function Divider(props: DividerProps) {
  return (
    <MuiDivider
      {...props}
      sx={{
        borderColor: 'gray.med',
        ...(props.sx || {}),
      }}
    />
  );
}
