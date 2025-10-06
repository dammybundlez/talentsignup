/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [ './src/create-account.html' , './src/code-verify.html' , './src/login.html' , './src/step-1.html' , './src/step-2.html' , './src/step-3.html'],
  theme: {
    extend: {
      fontFamily : {
        inter : [ 'Inter' , 'san-serif']
      }
    },
  },
  plugins: [],
}

