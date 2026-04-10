# 📚 Adding More Foundation Data

## Quick Guide: Adding New Brands and Shades

### Add a Brand

In [lib/data/foundations.json](lib/data/foundations.json), add to `brands` array:

```json
{
  "id": "rare-beauty",
  "name": "Rare Beauty",
  "description": "Clean makeup celebrating uniqueness",
  "website": "https://www.rarebeauty.com",
  "priceRange": "mid-range"
}
```

### Add Foundation Products

Add to `foundations` array:

```json
{
  "id": "rare-liquid-touch",
  "brandId": "rare-beauty",
  "name": "Liquid Touch Weightless Foundation",
  "finish": "natural",
  "coverage": "medium",
  "price": 35,
  "shades": [...]
}
```

### Add Shades (Most Important!)

```json
{
  "id": "rare-lt-110w",
  "name": "110W",
  "hex": "#F4C8AD",
  "undertone": "warm",
  "description": "Light with warm undertones"
}
```

## 🎨 Getting Accurate Hex Colors

1. Visit brand's official website
2. Use browser DevTools color picker on swatches
3. Verify with color picker tools (Adobe Color, ColorZilla)
4. Cross-reference with Temptalia foundation matrix

## 🌡️ Undertone Quick Reference

- **Warm**: Peachy, golden, yellow tones (#D9A382 example)
- **Cool**: Pink, blue undertones (#E8B5C8 example)
- **Neutral**: Balanced, no strong undertone
- **Olive**: Green/yellow-green tones

## ✅ After Adding Data

1. Save the JSON file
2. Refresh browser at localhost:3000
3. Search for your new shades to test
4. Verify matches look correct

## 📊 Priority Brands to Add Next

**Drugstore**: L'Oréal True Match, Revlon ColorStay, CoverGirl TruBlend
**Mid-Range**: Too Faced, Urban Decay, Estée Lauder
**Luxury**: Giorgio Armani, Tom Ford, Dior

---

For full instructions, see the original plan in session memory.
