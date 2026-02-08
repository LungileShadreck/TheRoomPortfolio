tailwind.config = {
    theme: {
        extend: {
            colors: {
                brand: {
                    black: '#051F20', // Deepest Green (Background)
                    dark: '#0B2B26', // Secondary Dark (Cards)
                    deep: '#163832', // Tertiary (Borders)
                    medium: '#235347', // Interactive
                    accent: '#8EB69B', // Sage Green (Highlights)
                    white: '#DAF1DE', // Pale Mint (Text)
                    gray: '#8EB69B', // Remap gray to Sage for harmony
                    green: '#8EB69B', // Remap green to Sage
                }
            },
            fontFamily: {
                // Syne offers that "Art/Strategy" mix - bold but quirky/human
                heading: ['Syne', 'sans-serif'],
                // Inter for pure functionality and clarity
                body: ['Inter', 'sans-serif'],
            },
            backgroundImage: {
                'noise': "url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSI1MDAiIGhlaWdodD0iNTAwIj48ZmlsdGVyIGlkPSJnoiPjxmZVR1cmJ1bGVuY2UgdHlwZT0iZnJhY3RhbE5vaXNlIiBiYXNlRnJlcXVlbmN5PSIwLjY1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI24pIiBvcGFjaXR5PSIwLjA1Ii8+PC9zdmc+')",
            },
            fontSize: {
                'display': ['clamp(3rem, 10vw, 8rem)', { lineHeight: '0.9' }],
            }
        }
    }
}
