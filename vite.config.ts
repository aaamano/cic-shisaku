import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tailwindcss from '@tailwindcss/vite'

// GitHub Pages のサブパス（/cic-shisaku/）でも動くよう、相対パスで出力する
export default defineConfig({
  base: './',
  plugins: [react(), tailwindcss()],
})
