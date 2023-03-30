import React from "react";
import MuiDatePicker, {
  type DatePickerProps as MuiDatePickerProps,
} from "@mui/material/DatePicker";

export type DatePickerProps = MuiDatePickerProps;

/**
 * [API](https://mui.com/material-ui/api/DatePicker/)
 *
 * [Demo](https://mui.com/material-ui/react-DatePicker/)
 *
 * @example
 * <DatePicker open={open} onClose={closeDatePicker}>Hello</DatePicker>
 */
export default function DatePicker(props: DatePickerProps) {
  return <MuiDatePicker {...props} />;
}
