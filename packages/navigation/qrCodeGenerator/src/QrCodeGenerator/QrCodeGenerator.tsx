import type React from 'react'
import { useRef, useState } from 'react'
import assert from '@useweb/assert'
import Box from '@useweb/ui/Box'
import Button from '@useweb/ui/Button'
import Text from '@useweb/ui/Text'
import QRCode from 'react-qr-code'

export type QrCodeGeneratorProps = {
  defaultUrl?: string
  size?: number
  onGenerate?: (props: { dataUrl: string; url: string }) => void
  showDownloadButton?: boolean
  centerImage?: {
    src: string
    size?: number
    borderRadius?: number
  }
  errorCorrectionLevel?: 'L' | 'M' | 'Q' | 'H'
  backgroundColor?: string
  foregroundColor?: string
}

export default function QrCodeGenerator(props: QrCodeGeneratorProps) {
  assert<QrCodeGeneratorProps>({ props, requiredProps: [] })

  const defaultUrl = props.defaultUrl || ''
  const size = props.size || 256
  const showDownloadButton = props.showDownloadButton ?? true
  const backgroundColor = props.backgroundColor || '#ffffff'
  const foregroundColor = props.foregroundColor || '#000000'
  const errorCorrectionLevel = props.errorCorrectionLevel || 'M'

  const qrRef = useRef<HTMLDivElement>(null)
  const [url, setUrl] = useState(defaultUrl)
  const [error, setError] = useState<string | null>(null)
  const [showQr, setShowQr] = useState(!!defaultUrl)
  const [downloadFormat, setDownloadFormat] = useState<'svg' | 'png'>('svg')
  const [selectedDevice, setSelectedDevice] = useState<string>('iphone-15-pro-max')
  const [wallpaperStyle, setWallpaperStyle] = useState<string>('gradient-purple')

  // Device wallpaper dimensions
  const deviceDimensions = {
    'iphone-15-pro-max': { width: 1290, height: 2796 },
    'iphone-16': { width: 1179, height: 2556 },
    'iphone-16-pro': { width: 1206, height: 2622 },
    'iphone-16-pro-max': { width: 1320, height: 2868 },
    'samsung-s24-ultra': { width: 1440, height: 3120 },
    'pixel-8-pro': { width: 1344, height: 2992 },
  }

  // Wallpaper style definitions
  const wallpaperStyles = {
    'solid-black': {
      name: 'Solid Black',
      type: 'solid',
      colors: ['#000000'],
    },
    'gradient-purple': {
      name: 'Purple Gradient',
      type: 'gradient',
      colors: ['#667eea', '#764ba2'],
    },
    'gradient-blue': {
      name: 'Blue Gradient',
      type: 'gradient',
      colors: ['#4facfe', '#00f2fe'],
    },
    'gradient-sunset': {
      name: 'Sunset Gradient',
      type: 'gradient',
      colors: ['#ff9a9e', '#fecfef'],
    },
    'gradient-ocean': {
      name: 'Ocean Gradient',
      type: 'gradient',
      colors: ['#2193b0', '#6dd5ed'],
    },
    'gradient-forest': {
      name: 'Forest Gradient',
      type: 'gradient',
      colors: ['#134e5e', '#71b280'],
    },
    'solid-white': {
      name: 'Solid White',
      type: 'solid',
      colors: ['#ffffff'],
    },
    'solid-dark-blue': {
      name: 'Dark Blue',
      type: 'solid',
      colors: ['#1a1a2e'],
    },
  }

  const handleGenerate = () => {
    if (!url.trim()) {
      setError('Please enter a URL')
      return
    }

    // Validate URL format
    try {
      new URL(url.trim())
    } catch {
      setError('Please provide a valid website URL')
      return
    }

    setError(null)
    setShowQr(true)

    // Call onGenerate callback if provided
    if (props.onGenerate) {
      // We'll generate a data URL from the SVG for the callback
      setTimeout(() => {
        const svgElement = qrRef.current?.querySelector('svg')
        if (svgElement) {
          const dataUrl = svgToDataUrl(svgElement)
          props.onGenerate!({ dataUrl, url: url.trim() })
        }
      }, 100)
    }
  }

  const handleDownload = () => {
    const svgElement = qrRef.current?.querySelector('svg')
    if (!svgElement) return

    if (downloadFormat === 'svg') {
      // Download as SVG
      const svgData = new XMLSerializer().serializeToString(svgElement)
      const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' })

      const link = document.createElement('a')
      link.download = `qr-code-${Date.now()}.svg`
      link.href = URL.createObjectURL(svgBlob)

      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      URL.revokeObjectURL(link.href)
    } else {
      // Download as PNG
      const svgData = new XMLSerializer().serializeToString(svgElement)
      const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' })
      const url = URL.createObjectURL(svgBlob)

      const canvas = document.createElement('canvas')
      canvas.width = size
      canvas.height = size
      const ctx = canvas.getContext('2d')

      if (!ctx) return

      const img = new Image()
      img.onload = () => {
        ctx.drawImage(img, 0, 0, size, size)

        const link = document.createElement('a')
        link.download = `qr-code-${Date.now()}.png`
        link.href = canvas.toDataURL('image/png')

        document.body.appendChild(link)
        link.click()
        document.body.removeChild(link)

        URL.revokeObjectURL(url)
      }
      img.src = url
    }
  }

  const handleDownloadWallpaper = () => {
    const svgElement = qrRef.current?.querySelector('svg')
    if (!svgElement) return

    const dimensions = deviceDimensions[selectedDevice as keyof typeof deviceDimensions]
    const canvas = document.createElement('canvas')
    canvas.width = dimensions.width
    canvas.height = dimensions.height
    const ctx = canvas.getContext('2d')

    if (!ctx) return

    const selectedStyle = wallpaperStyles[wallpaperStyle as keyof typeof wallpaperStyles]

    // Create background based on style type
    if (selectedStyle.type === 'gradient') {
      const gradient = ctx.createLinearGradient(0, 0, 0, dimensions.height)
      gradient.addColorStop(0, selectedStyle.colors[0])
      gradient.addColorStop(1, selectedStyle.colors[1])
      ctx.fillStyle = gradient
    } else {
      // Solid color
      ctx.fillStyle = selectedStyle.colors[0]
    }

    // Fill background
    ctx.fillRect(0, 0, dimensions.width, dimensions.height)

    // Convert SVG to image and draw centered
    const svgData = new XMLSerializer().serializeToString(svgElement)
    const svgBlob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' })
    const svgUrl = URL.createObjectURL(svgBlob)

    const img = new Image()
    img.onload = () => {
      // Calculate QR code size (30% of screen width, max 400px)
      const qrSize = Math.min(dimensions.width * 0.3, 400)
      const qrX = (dimensions.width - qrSize) / 2
      const qrY = (dimensions.height - qrSize) / 2

      // Draw white background for QR code with padding
      const padding = 20
      ctx.fillStyle = '#ffffff'
      ctx.fillRect(
        qrX - padding,
        qrY - padding,
        qrSize + padding * 2,
        qrSize + padding * 2,
      )

      // Draw QR code
      ctx.drawImage(img, qrX, qrY, qrSize, qrSize)

      // Download wallpaper
      const link = document.createElement('a')
      const deviceName = selectedDevice
        .replace(/-/g, ' ')
        .replace(/\b\w/g, (l) => { return l.toUpperCase() })
      link.download = `qr-wallpaper-${deviceName.replace(/\s/g, '-')}-${Date.now()}.png`
      link.href = canvas.toDataURL('image/png')

      document.body.appendChild(link)
      link.click()
      document.body.removeChild(link)

      URL.revokeObjectURL(svgUrl)
    }
    img.src = svgUrl
  }

  const handleKeyPress = (event: React.KeyboardEvent) => {
    if (event.key === 'Enter') {
      handleGenerate()
    }
  }

  return (
    <Box
      data-id='QrCodeGenerator'
      sx={{
        display: 'grid',
        gap: 3,
        padding: 3,
        maxWidth: '500px',
        margin: '0 auto',
      }}
    >
      <Text text='QR Code Generator' variant='h4' sx={{ textAlign: 'center' }} />

      <Box sx={{ display: 'grid', gap: 2 }}>
        <Text text='Website URL:' variant='body1' />
        <Box
          component='input'
          type='url'
          placeholder='https://example.com'
          sx={{
            padding: '12px',
            border: '1px solid #ccc',
            borderRadius: '4px',
            fontSize: '16px',
            width: '100%',
            boxSizing: 'border-box',
          }}
          {...({
            value: url,
            onChange: (e: React.ChangeEvent<HTMLInputElement>) => { return setUrl(e.target.value) },
            onKeyPress: handleKeyPress,
          } as any)}
        />
      </Box>

      <Button
        name='generate-qr-code'
        onClick={handleGenerate}
        disabled={!url.trim()}
        variant='contained'
        sx={{ width: '100%' }}
      >
        Generate QR Code
      </Button>

      {error && (
        <Box
          sx={{
            padding: 2,
            backgroundColor: '#ffebee',
            border: '1px solid #f44336',
            borderRadius: '4px',
          }}
        >
          <Text text={error} sx={{ color: '#d32f2f' }} />
        </Box>
      )}

      {showQr && url.trim() && (
        <Box
          ref={qrRef}
          sx={{
            display: 'grid',
            gap: 2,
            justifyItems: 'center',
            padding: 2,
            backgroundColor: '#f5f5f5',
            borderRadius: '8px',
          }}
        >
          <QRCode
            value={url.trim()}
            size={size}
            level={errorCorrectionLevel}
            bgColor={backgroundColor}
            fgColor={foregroundColor}
            style={{
              border: '1px solid #ddd',
              borderRadius: '4px',
            }}
          />

          {showDownloadButton && (
            <Box sx={{ display: 'grid', gap: 2, width: '100%' }}>
              <Box sx={{ display: 'grid', gap: 1 }}>
                <Text text='Download Format:' variant='body2' />
                <Box
                  component='select'
                  sx={{
                    padding: '8px 12px',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                    fontSize: '14px',
                    backgroundColor: '#fff',
                    cursor: 'pointer',
                  }}
                  {...({
                    value: downloadFormat,
                    onChange: (e: React.ChangeEvent<HTMLSelectElement>) =>
                      { return setDownloadFormat(e.target.value as 'svg' | 'png') },
                  } as any)}
                >
                  <option value='svg'>SVG (Vector)</option>
                  <option value='png'>PNG (Raster)</option>
                </Box>
              </Box>

              <Button
                name='download-qr-code'
                onClick={handleDownload}
                variant='outlined'
                sx={{ width: '100%' }}
              >
                Download {downloadFormat.toUpperCase()}
              </Button>

              {/* Wallpaper Download Section */}
              <Box
                sx={{
                  display: 'grid',
                  gap: 1,
                  marginTop: 2,
                  paddingTop: 2,
                  borderTop: '1px solid #ddd',
                }}
              >
                <Text text='Phone Wallpaper:' variant='body2' />

                <Text text='Background Style:' variant='body2' />
                <Box
                  component='select'
                  sx={{
                    padding: '8px 12px',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                    fontSize: '14px',
                    backgroundColor: '#fff',
                    cursor: 'pointer',
                  }}
                  {...({
                    value: wallpaperStyle,
                    onChange: (e: React.ChangeEvent<HTMLSelectElement>) =>
                      { return setWallpaperStyle(e.target.value) },
                  } as any)}
                >
                  <option value='gradient-purple'>Purple Gradient</option>
                  <option value='gradient-blue'>Blue Gradient</option>
                  <option value='gradient-sunset'>Sunset Gradient</option>
                  <option value='gradient-ocean'>Ocean Gradient</option>
                  <option value='gradient-forest'>Forest Gradient</option>
                  <option value='solid-black'>Solid Black</option>
                  <option value='solid-white'>Solid White</option>
                  <option value='solid-dark-blue'>Solid Dark Blue</option>
                </Box>

                <Text text='Device:' variant='body2' />
                <Box
                  component='select'
                  sx={{
                    padding: '8px 12px',
                    border: '1px solid #ccc',
                    borderRadius: '4px',
                    fontSize: '14px',
                    backgroundColor: '#fff',
                    cursor: 'pointer',
                  }}
                  {...({
                    value: selectedDevice,
                    onChange: (e: React.ChangeEvent<HTMLSelectElement>) =>
                      { return setSelectedDevice(e.target.value) },
                  } as any)}
                >
                  <option value='iphone-15-pro-max'>iPhone 15 Pro Max</option>
                  <option value='iphone-16'>iPhone 16</option>
                  <option value='iphone-16-pro'>iPhone 16 Pro</option>
                  <option value='iphone-16-pro-max'>iPhone 16 Pro Max</option>
                  <option value='samsung-s24-ultra'>Samsung S24 Ultra</option>
                  <option value='pixel-8-pro'>Google Pixel 8 Pro</option>
                </Box>

                <Button
                  name='download-wallpaper'
                  onClick={handleDownloadWallpaper}
                  variant='contained'
                  sx={{
                    width: '100%',
                    backgroundColor: '#9c27b0',
                    '&:hover': { backgroundColor: '#7b1fa2' },
                  }}
                >
                  Download Wallpaper
                </Button>
              </Box>
            </Box>
          )}
        </Box>
      )}
    </Box>
  )
}

// Helper function to convert SVG to data URL
function svgToDataUrl(svgElement: SVGElement): string {
  const svgData = new XMLSerializer().serializeToString(svgElement)
  return `data:image/svg+xml;base64,${btoa(svgData)}`
}
