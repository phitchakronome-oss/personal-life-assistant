import type { Config } from 'tailwindcss'
import defaultTheme from 'tailwindcss/defaultTheme'
import typography from '@tailwindcss/typography'

export default <Partial<Config>>{
  plugins: [
    typography()
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Prompt', 'Nunito', ...defaultTheme.fontFamily.sans]
      }
    }
  }
}
