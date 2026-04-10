# 💄 ShadeSync

**Find your perfect foundation match across all brands**

ShadeSync is a foundation shade matching website that helps you discover equivalent shades across different makeup brands. If you know your shade in one brand (e.g., "Macao" in NARS), ShadeSync will find matching shades in Fenty Beauty, MAC, Maybelline, Charlotte Tilbury, and more.

## ✨ Features

- 🎨 **Smart Color Matching** - Uses LAB color space technology for perceptually accurate shade matching
- 🌡️ **Undertone Analysis** - Filter by warm, cool, neutral, or olive undertones
- 💅 **Visual Swatches** - See actual color swatches for each shade
- 🔍 **Intelligent Search** - Search by shade name, brand, or both
- 📊 **Similarity Scores** - See how closely shades match (0-100% scale)
- 🎭 **Multiple Filters** - Filter by undertone, finish type, and coverage level
- 🏷️ **Multi-Brand Support** - Compare shades across drugstore, mid-range, and luxury brands

## 🚀 Getting Started

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

```bash
# Install dependencies (already done if you just set up the project)
npm install

# Start development server
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🎯 How to Use

1. **Search for your shade**: Type your current foundation shade in the search bar (e.g., "Macao", "NC35", "Fenty 290")
2. **View matches**: See all matching shades across other brands, sorted by similarity
3. **Apply filters**: Use undertone, finish, and coverage filters to refine results
4. **Compare shades**: Each result shows:
   - Visual color swatch
   - Brand and product name
   - Similarity percentage
   - Undertone match indicator
   - Price information

## 📊 Current Database

- **5 Brands**: NARS, Fenty Beauty, MAC Cosmetics, Maybelline, Charlotte Tilbury
- **40+ Shades**: Curated selection across all skin tones
- **Undertone Coverage**: Warm, cool, neutral, and olive undertones

## 🛠️ Tech Stack

- **Framework**: Next.js 15 with App Router
- **Language**: TypeScript
- **Styling**: TailwindCSS with custom vibrant theme
- **Color Science**: LAB color space for accurate matching
- **API**: Built-in Next.js API routes

## 📁 Project Structure

```
shade-sync/
├── app/                    # Next.js app directory
│   ├── api/               # API routes
│   │   ├── match/         # Shade matching endpoint
│   │   └── search/        # Search endpoint
│   ├── page.tsx           # Home page
│   ├── layout.tsx         # Root layout
│   └── globals.css        # Global styles
├── components/            # React components
│   ├── ShadeSearch.tsx    # Search with autocomplete
│   ├── ShadeCard.tsx      # Individual shade display
│   ├── MatchResults.tsx   # Results grid
│   └── UndertoneFilter.tsx # Filter controls
├── lib/                   # Utilities and data
│   ├── types.ts           # TypeScript interfaces
│   ├── colorMatcher.ts    # Color matching algorithms
│   ├── database.ts        # Data access functions
│   ├── undertoneDetection.ts # Undertone utilities
│   └── data/
│       └── foundations.json # Foundation database
└── public/                # Static assets
```

## 🧪 Example Searches

Try these searches to see ShadeSync in action:

- **"Macao"** - NARS Sheer Glow Foundation shade with warm peachy undertones
- **"Fenty 290"** - Fenty Beauty Pro Filt'r medium shade
- **"NC35"** - MAC Studio Fix Fluid medium shade
- **"220"** - Maybelline Fit Me shade

## 🔬 How It Works

1. **Color Conversion**: Hex colors are converted to LAB color space (L\*a\*b\*)
2. **Distance Calculation**: Delta E formula calculates perceptual color difference
3. **Similarity Scoring**: Converts Delta E to 0-100% similarity score
4. **Undertone Matching**: Checks undertone compatibility for better matches
5. **Smart Filtering**: Applies user preferences for finish type and coverage

## 🎨 Color Matching Algorithm

ShadeSync uses the **CIE LAB color space** (also known as L\*a\*b\*) instead of RGB or HSL because:

- **Perceptually uniform**: Equal distances in LAB space represent equal perceived color differences
- **Device-independent**: Consistent across monitors and devices
- **Human vision**: Designed to approximate human color perception
- **Industry standard**: Used in professional color matching applications

The **Delta E** (ΔE) formula measures color difference:
- ΔE < 1: Imperceptible difference
- ΔE 1-2: Barely noticeable
- ΔE 2-10: Noticeable but close match
- ΔE > 10: Very different colors

## 📈 Future Enhancements

### Phase 2 (Planned)
- Compare view for side-by-side brand comparison
- Community-contributed shade matches
- Expanded brand coverage (10+ brands)
- Enhanced data model with finish types and coverage

### Phase 3 (Planned)
- AI-powered selfie analysis for shade recommendations
- User accounts for saving favorites
- Product recommendations based on skin type
- Integration with makeup APIs

## 🤝 Contributing

To add more foundation shades:

1. Edit `lib/data/foundations.json`
2. Add shades with accurate hex colors and undertones
3. Follow the existing data structure
4. Test matches against known equivalent shades

## 📝 License

MIT License - Feel free to use for personal or commercial projects

## 💖 Made For

Makeup lovers who want to:
- Find their shade in a new brand
- Avoid buying the wrong foundation
- Explore new products confidently
- Save money on shade mismatches

---

**ShadeSync** - Never buy the wrong shade again! 💄✨

