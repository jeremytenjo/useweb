import generateQrCode from '../src/generateQrCode/generateQrCode'

async function basicExample() {
  console.log('Basic QR Code Example')

  const result = await generateQrCode({
    url: 'https://example.com',
  })

  console.log('Generated QR code data URL:', result.dataUrl.substring(0, 50) + '...')
  console.log('Buffer size:', result.buffer.length)
}

async function withCenterImageExample() {
  console.log('QR Code with Center Image Example')

  const result = await generateQrCode({
    url: 'https://github.com',
    size: 300,
    errorCorrectionLevel: 'H', // Higher error correction for center image
    centerImage: {
      src: 'https://placehold.co/60x60/4285F4/FFFFFF?text=LOGO',
      size: 60,
      borderRadius: 8,
    },
    backgroundColor: '#ffffff',
    foregroundColor: '#000000',
  })

  console.log('Generated QR code with center image')
  console.log('Data URL length:', result.dataUrl.length)
}

async function customizedExample() {
  console.log('Customized QR Code Example')

  const result = await generateQrCode({
    url: 'https://useweb.org',
    size: 400,
    errorCorrectionLevel: 'M',
    backgroundColor: '#f0f0f0',
    foregroundColor: '#333333',
  })

  console.log('Generated customized QR code')
  console.log('Size:', result.size)
}

// Run examples
async function runExamples() {
  try {
    await basicExample()
    console.log('---')

    await withCenterImageExample()
    console.log('---')

    await customizedExample()
    console.log('---')

    console.log('All examples completed successfully!')
  } catch (error) {
    console.error('Example failed:', error)
  }
}

runExamples()
