import localFont from 'next/font/local'
 
// define a custom local font where GreatVibes-Regular.ttf is stored in the styles folder
const greatVibes = localFont({src: '../public/fonts/BG15Regular.otf' })
const BG15 = localFont({src: '../public/fonts/BG15Regular.otf' })
const BG79 = localFont({src: '../public/fonts/BG79Regular.otf' })
const BG35 = localFont({src: '../public/fonts/BG35Regular.otf' })


 
export { BG15, BG79, BG35, greatVibes }