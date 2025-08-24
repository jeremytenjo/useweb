//https://storybook.js.org/docs/react/writing-docs/docs-page
// https://github.com/storybookjs/storybook/tree/next/code/frameworks/nextjs?ref=storybook-blog
import React from 'react'

import { QrCodeGenerator, type QrCodeGeneratorProps } from '../src'

const defaultArgs: QrCodeGeneratorProps = {
  defaultUrl: 'https://example.com',
  size: 256,
  showDownloadButton: true,
}

export default {
  title: 'navigation/qrCodeGenerator/QrCodeGenerator',
  component: QrCodeGenerator,
  args: defaultArgs,
  parameters: {
    signInAs: false,
  },
}

// eslint-disable-next-line @typescript-eslint/no-unused-vars
const Template = (args: QrCodeGeneratorProps) => {
  return (
    <>
      <QrCodeGenerator {...args} />
    </>
  )
}

export const Default = {
  render: (args: QrCodeGeneratorProps) => {
    return <Template {...args} />
  },
}

export const WithCenterImage = {
  ...Default,
  args: {
    ...defaultArgs,
    defaultUrl: 'https://github.com',
    size: 300,
    centerImage: {
      src: 'https://placehold.co/60x60/4285F4/FFFFFF?text=LOGO',
      size: 60,
      borderRadius: 8,
    },
    errorCorrectionLevel: 'H',
  } as QrCodeGeneratorProps,
}

export const CustomColors = {
  ...Default,
  args: {
    ...defaultArgs,
    defaultUrl: 'https://useweb.org',
    size: 280,
    backgroundColor: '#f8f9fa',
    foregroundColor: '#212529',
    errorCorrectionLevel: 'M',
  } as QrCodeGeneratorProps,
}

export const LargeWithLogo = {
  ...Default,
  args: {
    ...defaultArgs,
    defaultUrl: 'https://react.dev',
    size: 400,
    centerImage: {
      src: 'https://placehold.co/80x80/61DAFB/000000?text=R',
      size: 80,
      borderRadius: 12,
    },
    backgroundColor: '#ffffff',
    foregroundColor: '#20232a',
    errorCorrectionLevel: 'H',
  } as QrCodeGeneratorProps,
}

export const NoDownloadButton = {
  ...Default,
  args: {
    ...defaultArgs,
    defaultUrl: 'https://storybook.js.org',
    showDownloadButton: false,
    onGenerate: ({ dataUrl, url }) => {
      console.log('QR Code generated for:', url)
      console.log('Data URL length:', dataUrl.length)
    },
  } as QrCodeGeneratorProps,
}

export const HighErrorCorrection = {
  ...Default,
  args: {
    ...defaultArgs,
    defaultUrl: 'https://typescript.org',
    size: 320,
    errorCorrectionLevel: 'H',
    centerImage: {
      src: 'https://placehold.co/64x64/007ACC/FFFFFF?text=TS',
      size: 64,
      borderRadius: 4,
    },
  } as QrCodeGeneratorProps,
}

// Example with empty URL to test validation
export const EmptyUrl = {
  ...Default,
  args: {
    ...defaultArgs,
    defaultUrl: '',
  } as QrCodeGeneratorProps,
}

// Example with wallpaper feature
export const WithWallpaperFeature = {
  ...Default,
  args: {
    ...defaultArgs,
    defaultUrl: 'https://mywebsite.com',
    size: 280,
    backgroundColor: '#ffffff',
    foregroundColor: '#1a1a1a',
    errorCorrectionLevel: 'H',
    showDownloadButton: true,
  } as QrCodeGeneratorProps,
}

// Example showcasing wallpaper color customization with center logo
export const WallpaperColorCustomization = {
  ...Default,
  args: {
    ...defaultArgs,
    defaultUrl: 'https://app.mycompany.com',
    size: 300,
    backgroundColor: '#ffffff',
    foregroundColor: '#2563eb',
    errorCorrectionLevel: 'H',
    centerImage: {
      src: 'https://placehold.co/70x70/2563eb/FFFFFF?text=APP',
      size: 70,
      borderRadius: 10,
    },
    showDownloadButton: true,
  } as QrCodeGeneratorProps,
}
