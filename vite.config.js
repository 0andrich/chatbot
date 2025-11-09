import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/v1': {
        // target: 'https://c5e7-211-177-228-64.ngrok-free.app/',
        target: 'http://localhost:8080',
        changeOrigin: true,
        // CORS 관련 이슈 해결 위해 아래 옵션 추가 (필수는 아니지만 유용)
        secure: false, // https 인증서 검증 비활성화
      }
    }
  }
})

