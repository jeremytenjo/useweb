# @useweb/qr-code-generator

A powerful QR code generator that creates QR codes linking to websites with support for custom center images, colors, and styling options.

## Features

- 🔗 Generate QR codes for website URLs
- 🖼️ Add custom center images (logos, icons)
- 🎨 Customizable colors and styling
- ⚙️ Configurable error correction levels
- 📱 React component with built-in UI
- 💾 Download functionality
- 🛡️ TypeScript support

## Installation

```bash
npm install @useweb/qr-code-generator
```

## Basic Usage

### Function API

```typescript
import { generateQrCode } from '@useweb/qr-code-generator';

// Basic QR code generation
const result = await generateQrCode({
  url: 'https://example.com',
});

console.log(result.dataUrl); // Base64 data URL
console.log(result.buffer); // PNG Buffer
```

### React Component

```tsx
import { QrCodeGenerator } from '@useweb/qr-code-generator';

function App() {
  return (
    <QrCodeGenerator
      defaultUrl="https://example.com"
      onGenerate={({ dataUrl, url }) => {
        console.log('Generated QR code for:', url);
      }}
    />
  );
}
```

## Advanced Usage

### QR Code with Center Image

```typescript
const result = await generateQrCode({
  url: 'https://github.com',
  size: 300,
  errorCorrectionLevel: 'H', // Higher error correction for center images
  centerImage: {
    src: 'https://placehold.co/60x60/4285F4/FFFFFF?text=LOGO',
    size: 60,
    borderRadius: 8,
  },
  backgroundColor: '#ffffff',
  foregroundColor: '#000000',
});
```

### Custom Styled QR Code

```typescript
const result = await generateQrCode({
  url: 'https://useweb.org',
  size: 400,
  backgroundColor: '#f8f9fa',
  foregroundColor: '#212529',
  errorCorrectionLevel: 'M',
});
```

### React Component with Center Image

```tsx
<QrCodeGenerator
  defaultUrl="https://useweb.org"
  size={350}
  centerImage={{
    src: 'https://placehold.co/70x70/4285F4/FFFFFF?text=LOGO',
    size: 70,
    borderRadius: 12,
  }}
  errorCorrectionLevel="H"
  backgroundColor="#ffffff"
  foregroundColor="#000000"
  showDownloadButton={true}
/>;
```

## API Reference

### `generateQrCode(props)`

Generates a QR code with the specified options.

**Props:**

- `url` (string, required): The website URL to encode
- `size` (number, optional): QR code size in pixels (default: 256)
- `errorCorrectionLevel` ('L' | 'M' | 'Q' | 'H', optional): Error correction level (default: 'M')
- `centerImage` (object, optional): Center image configuration
  - `src` (string): Image source (URL, data URL, or file path)
  - `size` (number, optional): Image size in pixels (default: 20% of QR size)
  - `borderRadius` (number, optional): Border radius for rounded corners (default: 0)
- `backgroundColor` (string, optional): Background color (default: '#ffffff')
- `foregroundColor` (string, optional): Foreground color (default: '#000000')

**Returns:**

```typescript
{
  dataUrl: string; // Base64 data URL
  buffer: Buffer; // PNG buffer
  canvas: Canvas; // Canvas object
  size: number; // Final size
}
```

### `QrCodeGenerator` Component

React component with built-in UI for QR code generation.

**Props:**

- `defaultUrl` (string, optional): Initial URL value
- `size` (number, optional): QR code size (default: 256)
- `onGenerate` (function, optional): Callback when QR code is generated
- `showDownloadButton` (boolean, optional): Show download button (default: true)
- `centerImage` (object, optional): Same as generateQrCode centerImage
- `errorCorrectionLevel` (string, optional): Same as generateQrCode
- `backgroundColor` (string, optional): Same as generateQrCode
- `foregroundColor` (string, optional): Same as generateQrCode

## Error Correction Levels

- **L**: Low (~7% recovery)
- **M**: Medium (~15% recovery) - Default
- **Q**: Quartile (~25% recovery)
- **H**: High (~30% recovery) - Recommended for center images

## Center Image Guidelines

- Use error correction level 'H' for best results with center images
- Keep center image size to 20-30% of total QR code size
- Use high contrast images for better visibility
- Square images work best
- Consider adding border radius for better aesthetics

## Dependencies

- `react-qr-code`: Lightweight React QR code component
- `@useweb/assert`: Runtime validation
- `cross-fetch`: HTTP requests for remote images

## Browser Compatibility

- Modern browsers with SVG and Canvas support
- Lightweight React-focused implementation
- React 18+ for the component

## Examples

See the `/examples` directory for complete working examples:

- `basic.ts`: Core function usage examples
- `react-examples.tsx`: React component examples

## License

MIT
