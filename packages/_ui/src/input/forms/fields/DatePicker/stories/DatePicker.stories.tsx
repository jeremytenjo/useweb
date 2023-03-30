//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";

import DatePicker, { type DatePickerProps } from "../src/index";

const defaultArgs: DatePickerProps = {
  name: "DatePicker",
};

export default {
  title: "input/forms/fields/DatePicker",
  args: defaultArgs,
};

const Template = (args: DatePickerProps) => {
  return (
    <>
      <DatePicker {...args} />
    </>
  );
};

export const Default = {
  render: (args) => {
    return <Template {...args} />;
  },
};

// const variantArgs: DatePickerProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
