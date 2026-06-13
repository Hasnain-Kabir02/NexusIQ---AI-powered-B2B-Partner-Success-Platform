/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // Base surfaces — more layered depth
        background:    '#080C14',   // Deeper, near-black page bg
        surface:       '#0F1420',   // Card/panel background
        surfaceHover:  '#161C2C',   // Hover state
        surfaceBright: '#1C2338',   // Elevated surface (modals, active states)

        // Borders — more visible, layered
        border:        '#1E2640',   // Default border
        borderBright:  '#2D3654',   // Hover/focus border

        // Primary — upgraded to a more vivid, punchy blue
        primary:       '#4F8EF7',   // Main CTA color
        primaryHover:  '#3B7DE8',   // Button hover
        primaryMuted:  '#4F8EF715', // 8% opacity tint for backgrounds

        // Accent colors — new additions for visual richness
        accent:        '#7C6EF5',   // Purple accent (AI features, badges)
        accentHover:   '#6A5CE0',
        accentMuted:   '#7C6EF510', // 6% tint

        teal:          '#2DD4BF',   // Teal accent (positive metrics, wins)
        tealMuted:     '#2DD4BF12',

        amber:         '#F59E0B',   // Amber (warnings, hold states)
        amberMuted:    '#F59E0B12',

        rose:          '#F43F5E',   // Rose (lost deals, disqualified, errors)
        roseMuted:     '#F43F5E12',

        emerald:       '#10B981',   // Success/won states
        emeraldMuted:  '#10B98112',

        // Typography
        text:          '#EDF2F7',   // Bright white-ish body text
        textMuted:     '#8892A4',   // Secondary labels
        textFaint:     '#4A5568',   // Placeholder / disabled text
      },
      fontFamily: {
        sans: ['Inter', 'system-ui', '-apple-system', 'sans-serif'],
      },
      boxShadow: {
        card:   '0 1px 3px 0 rgba(0,0,0,0.4), 0 1px 2px -1px rgba(0,0,0,0.4)',
        cardHover: '0 4px 12px 0 rgba(0,0,0,0.5), 0 2px 4px -1px rgba(0,0,0,0.3)',
        glow:   '0 0 20px rgba(79,142,247,0.15)',
        glowAccent: '0 0 20px rgba(124,110,245,0.15)',
      },
    },
  },
  plugins: [],
}
