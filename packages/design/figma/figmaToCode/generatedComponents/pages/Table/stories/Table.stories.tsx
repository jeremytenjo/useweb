//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import PixelPerfect from '@useweb/pixel-perfect'

// import TableComponent from "../Table";

export default {
  title: 'design/FigmaToCode/pages/Table',
}

export const Default = {
  render: () => {
    return (
      <>
        <PixelPerfect
          hide={true}
          assets={[
            {
              width: 0,
              // Design https://www.figma.com/file/RtKeMMXoXeIytVrKIFhD5z/Figma-To-Code?node-id=678%3A241
              url: 'https://figma-alpha-api.s3.us-west-2.amazonaws.com/images/ff283723-4253-47dd-a545-98dd76d57797',
            },
          ]}
        />
        {/* <TableComponent /> */}
      </>
    )
  },
}
