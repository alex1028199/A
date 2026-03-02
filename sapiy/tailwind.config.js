/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        discord: {
          blue: '#7289da',
          light: '#ffffff',
          dark: '#2c2f33',
          darker: '#23272a',
          bg: '#36393f', // main chat area
          sidebar: '#2f3136', // channel list
          server: '#202225', // server list
          hover: '#393c43', // item hover
          active: '#42464d', // item active
          divider: '#42454a', // divider lines
          text: '#dcddde', // normal text
          muted: '#72767d', // muted text
          header: '#ffffff', // header text
        }
      }
    },
  },
  plugins: [],
}
