import assert from '@useweb/assert'
import crossfetch from 'cross-fetch'

export type GenerateQrCodeProps = {
  url: string
  size?: number
  errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H'
  centerImage?: {
    src: string
    size?: number
    borderRadius?: number
  }
  backgroundColor?: string
  foregroundColor?: string
}

export default async function generateQrCode(props: GenerateQrCodeProps) {
  assert<GenerateQrCodeProps>({
    props,
    requiredProps: ['url'],
  })

  const url = props.url
  const size = props.size || 256
  const backgroundColor = props.backgroundColor || '#ffffff'
  const foregroundColor = props.foregroundColor || '#000000'

  // Validate URL format
  try {
    new URL(url)
  } catch {
    throw new Error('Invalid URL provided', {
      cause: { publicErrorMessage: 'Please provide a valid website URL' },
    })
  }

  // Since we're using react-qr-code, we'll create a simple QR URL that can be used
  // For the actual canvas generation, it will be handled by the React component
  const qrUrl = `https://api.qrserver.com/v1/create-qr-code/?size=${size}x${size}&data=${encodeURIComponent(
    url,
  )}&bgcolor=${backgroundColor.replace('#', '')}&color=${foregroundColor.replace(
    '#',
    '',
  )}`

  // Create a canvas with the QR code
  const canvas = document.createElement('canvas')
  canvas.width = size
  canvas.height = size
  const ctx = canvas.getContext('2d')

  if (!ctx) {
    throw new Error('Failed to get canvas context', {
      cause: { publicErrorMessage: 'Canvas not supported in this environment' },
    })
  }

  // Load QR code image
  const qrImage = await loadImageFromSrc(qrUrl)
  ctx.drawImage(qrImage, 0, 0, size, size)

  // Add center image if provided
  if (props.centerImage) {
    const centerImage = props.centerImage
    const imageSize = centerImage.size || Math.floor(size * 0.2)
    const borderRadius = centerImage.borderRadius || 0

    try {
      const image = await loadImageFromSrc(centerImage.src)

      // Calculate center position
      const centerX = (size - imageSize) / 2
      const centerY = (size - imageSize) / 2

      // Save current context
      ctx.save()

      if (borderRadius > 0) {
        // Create rounded rectangle path
        createRoundedRectPath(ctx, centerX, centerY, imageSize, imageSize, borderRadius)
        ctx.clip()
      }

      // Draw background for better visibility
      ctx.fillStyle = backgroundColor
      ctx.fillRect(centerX - 2, centerY - 2, imageSize + 4, imageSize + 4)

      // Draw the center image
      ctx.drawImage(image, centerX, centerY, imageSize, imageSize)

      // Restore context
      ctx.restore()
    } catch (error) {
      console.warn('Failed to add center image:', error)
      // Continue without center image
    }
  }

  // Convert canvas to different formats
  const dataUrl = canvas.toDataURL('image/png')
  const buffer = await canvasToBuffer(canvas)

  return {
    dataUrl,
    buffer,
    canvas,
    size,
  }
}

export type GenerateQrCodeReturn = ReturnType<typeof generateQrCode>

// Helper function to load image from various sources
async function loadImageFromSrc(src: string): Promise<HTMLImageElement> {
  return new Promise((resolve, reject) => {
    const image = new Image()

    image.onload = () => {
      resolve(image)
    }

    image.onerror = () => {
      reject(new Error('Failed to load image'))
    }

    // Handle different image sources
    if (src.startsWith('http') || src.startsWith('data:')) {
      // Set CORS for remote images
      image.crossOrigin = 'anonymous'
      image.src = src
    } else {
      // For local files, we'll need to convert to data URL
      // This is a simplified approach - in production you might want to handle this differently
      reject(new Error('Local file paths not supported in browser environment'))
    }
  })
}

// Helper function to convert canvas to buffer
async function canvasToBuffer(canvas: HTMLCanvasElement): Promise<Buffer> {
  return new Promise((resolve) => {
    canvas.toBlob((blob) => {
      if (blob) {
        const reader = new FileReader()
        reader.onload = () => {
          const arrayBuffer = reader.result as ArrayBuffer
          resolve(Buffer.from(arrayBuffer))
        }
        reader.readAsArrayBuffer(blob)
      } else {
        // Fallback: convert data URL to buffer
        const dataUrl = canvas.toDataURL('image/png')
        const base64Data = dataUrl.split(',')[1]
        resolve(Buffer.from(base64Data, 'base64'))
      }
    }, 'image/png')
  })
}

// Helper function to create rounded rectangle path
function createRoundedRectPath(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  width: number,
  height: number,
  radius: number,
) {
  ctx.beginPath()
  ctx.moveTo(x + radius, y)
  ctx.lineTo(x + width - radius, y)
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius)
  ctx.lineTo(x + width, y + height - radius)
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height)
  ctx.lineTo(x + radius, y + height)
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius)
  ctx.lineTo(x, y + radius)
  ctx.quadraticCurveTo(x, y, x + radius, y)
  ctx.closePath()
}
