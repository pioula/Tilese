# Tilese Web

A Next.js web application for browsing and playing songs with chords.

## Features

- **Song Library**: Browse through a collection of songs
- **Chord Display**: View lyrics with chord notation positioned above the text
- **Song Details**: See key, capo, and artist information for each song
- **Responsive Design**: Works great on desktop and mobile devices

## Getting Started

First, install the dependencies:

```bash
npm install
```

Then, run the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the application.

## Project Structure

- `/pages` - Next.js pages and routing
  - `/songs` - Song library listing page
  - `/songs/[id].tsx` - Individual song detail page
- `/types` - TypeScript type definitions
- `/data` - Song data and helper functions
- `/styles` - CSS modules for styling

## Technologies

- **Next.js 12** - React framework
- **TypeScript** - Type safety
- **CSS Modules** - Scoped styling

## Future Features

- Add new songs functionality
- Transpose chords to different keys
- Save favorites
- Search and filter songs
- Export songs to PDF
