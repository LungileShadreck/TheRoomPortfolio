tailwind.config = {
    theme: {
        extend: {
            colors: {
                brand: {
                    black: '#DAF1DE', // Background -> Pale Mint
                    dark: '#C1D9CB', // Cards -> Sage Tint (Custom mix for light mode)
                    deep: '#8EB69B', // Borders -> Sage
                    medium: '#235347', // Interactive -> Mid Green (Unchanged-ish)
                    accent: '#051F20', // Accents -> Deepest Green
                    white: '#051F20', // Text -> Deepest Green
                    gray: '#163832', // Subtext -> Deep Jungle
                    green: '#235347', // Button Hover -> Mid Green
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
