# Fraud Detection Frontend

Modern Next.js 14 web application for credit card fraud detection analysis.

## Setup Instructions

### 1. Install Dependencies
```bash
npm install
```

### 2. Environment Configuration
Create or update `.env.local`:
```
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000
```

### 3. Start Development Server
```bash
npm run dev
```

Application will be available at: `http://localhost:3000`

## Available Scripts

```bash
# Development
npm run dev

# Production build
npm run build

# Start production server
npm start

# Linting
npm run lint
```

## Features

### Home Page (/)
- Transaction analysis form
- Real-time fraud probability prediction
- Risk assessment display
- Result visualization with progress bars
- Quick action recommendations
- Random data generator for testing

### Dashboard (/dashboard)
- Transaction statistics (total, high-risk, low-risk counts)
- Risk distribution pie chart
- Recent predictions feed
- Confidence level distribution
- Statistical summary (average, highest risk)
- Historical data visualization

## Component Structure

### UI Components (`components/ui/`)
- `Card.tsx` - Card container with variants
- `Button.tsx` - Customizable button component
- `Input.tsx` - Text input field
- `Progress.tsx` - Progress bar visualization
- `Badge.tsx` - Status badges with variants

### Layout Components (`components/`)
- `Navbar.tsx` - Top navigation with links
- `TransactionForm.tsx` - Fraud analysis form
- `ResultCard.tsx` - Prediction result display
- `RiskChart.tsx` - Risk distribution chart

### Context (`context/`)
- `PredictionContext.tsx` - State management for predictions

### Libraries (`lib/`)
- `api.ts` - FastAPI integration
- `utils.ts` - Utility functions

## Styling

### Tailwind CSS
- Dark fintech theme
- Gradient accents
- Smooth animations
- Responsive grid system

### Custom CSS
- `styles/globals.css` - Global styles
- `styles/components.css` - Component-specific styles

## API Integration

The app communicates with FastAPI backend via REST API:

```typescript
// Example API call
import { predictFraud } from '@/lib/api';

const result = await predictFraud({
  Time: 0,
  V1: -1.36,
  // ... other features
  Amount: 149.62
});
```

## Data Flow

1. User enters transaction data in form
2. Form validates and sends POST request to `/predict`
3. FastAPI returns fraud probability and risk level
4. Result displayed in ResultCard component
5. Prediction stored in React Context
6. Dashboard updates with new statistics

## Type Safety

All components use TypeScript for type safety:
- Pydantic-compatible models
- Strict type checking
- Better IDE support and autocomplete

## Performance Optimizations

- Image optimization with Next.js Image component
- Code splitting with dynamic imports
- Client-side state management (no unnecessary re-renders)
- Responsive images for different screen sizes

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Production Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel (Recommended)
```bash
npm install -g vercel
vercel
```

### Deploy to Other Platforms
See [Next.js Deployment](https://nextjs.org/docs/deployment)

## Troubleshooting

### API Connection Issues
- Check if backend is running on `http://localhost:8000`
- Verify `.env.local` has correct `NEXT_PUBLIC_API_BASE_URL`
- Check browser console for error messages

### Build Errors
- Delete `.next` folder: `rm -rf .next`
- Reinstall dependencies: `npm install`
- Clear npm cache: `npm cache clean --force`

### Port Already in Use
Change the default port:
```bash
npm run dev -- -p 3001
```

## Development Tips

1. Use React DevTools for component inspection
2. Check network tab for API requests
3. Use Next.js built-in logging for debugging
4. Tailwind IntelliSense extension for VS Code

## File Structure Best Practices

- Components are modules (`.tsx` files)
- One component per file
- Reusable UI components in `components/ui/`
- Feature-specific components in appropriate folders
- Keep CSS co-located with components

## Contributing

When adding new components:
1. Create new file in appropriate directory
2. Export component as default
3. Add TypeScript types
4. Use Tailwind CSS for styling
5. Test on multiple screen sizes
