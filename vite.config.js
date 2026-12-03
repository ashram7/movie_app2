import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    base: '/movie_app2/',    // 앞뒤 슬래시(/)를 꼭 붙여야 함  
})
