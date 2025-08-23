import React from 'react'
import QrCodeGenerator from '../src/QrCodeGenerator/QrCodeGenerator'

// Basic usage example
export const BasicExample = () => {
  return <QrCodeGenerator defaultUrl='https://example.com' />
}

// Example with custom configuration
export const CustomConfigExample = () => {
  return (
    <QrCodeGenerator
      defaultUrl='https://github.com'
      size={300}
      backgroundColor='#f8f9fa'
      foregroundColor='#212529'
      errorCorrectionLevel='H'
      onGenerate={({ dataUrl, url }) => {
        console.log('QR Code generated for:', url)
        console.log('Data URL length:', dataUrl.length)
      }}
    />
  )
}

// Example with center image
export const WithCenterImageExample = () => {
  return (
    <QrCodeGenerator
      defaultUrl='https://useweb.org'
      size={350}
      centerImage={{
        src: 'https://placehold.co/70x70/4285F4/FFFFFF?text=LOGO',
        size: 70,
        borderRadius: 12,
      }}
      errorCorrectionLevel='H'
      showDownloadButton={true}
    />
  )
}

// Example without download button
export const NoDownloadExample = () => {
  return (
    <QrCodeGenerator
      defaultUrl='https://react.dev'
      showDownloadButton={false}
      onGenerate={({ dataUrl, url }) => {
        // Custom handling instead of download
        console.log('Custom handler for QR code:', url)
      }}
    />
  )
}
