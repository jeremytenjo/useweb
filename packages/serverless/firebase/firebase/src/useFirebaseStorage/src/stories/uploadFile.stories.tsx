//https://storybook.js.org/docs/react/writing-docs/docs-page
import React from 'react'
import AsyncTester from '@useweb/async-tester'
import FileInput from '@useweb/ui/FileInput'

import { uploadFile, type UploadFileProps, type UploadFileReturn } from '../index'

const defaultArgs: UploadFileProps = {
  storageFolder: 'testFiles',
  file: undefined as any,
}

export default {
  title: 'Serverless/Firebase/useFirebase/useFirebaseStorage/Upload File',
  args: defaultArgs,
}

const Template = (args: typeof defaultArgs) => {
  const fn = async (triggerProps = {}) => {
    return await uploadFile({ ...args, ...triggerProps })
  }

  return (
    <>
      <AsyncTester<Awaited<UploadFileReturn>, UploadFileProps>
        fn={fn}
        triggerComponent={({ exec }) => {
          return (
            <FileInput
              name='file'
              onFileInput={({ files }) => {
                exec({ files } as any)
              }}
            />
          )
        }}
        resultComponent={({ result }) => {
          return (
            <img
              src={result.downloadUrl}
              alt='asdf'
              style={{
                width: 300,
                height: 300,
              }}
            />
          )
        }}
      />
    </>
  )
}

export const Default = {
  render: (args: UploadFileProps) => {
    return <Template {...args} />
  },
}

// const variantArgs: UploadFileProps = {
//  name: 'World',
// }

// export const Variant = {
//  ...Default,
//  args: variantArgs
// }
