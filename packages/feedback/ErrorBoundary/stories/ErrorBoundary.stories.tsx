//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from "react";

import ErrorBoundary, { type ErrorBoundaryProps } from "../src/index";

const defaultArgs: ErrorBoundaryProps = {
  name: "ErrorBoundary",
};

export default {
  title: "Users/jeremytenjo/Dev/useweb/packages/feedback/ErrorBoundary",
  args: defaultArgs,
};

const Template = (args: ErrorBoundaryProps) => {
  return (
    <>
      <ErrorBoundary {...args} />
    </>
  );
};

export const Default = {
  render: (args) => {
    return <Template {...args} />;
  },
};

// const variantArgs: ErrorBoundaryProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
