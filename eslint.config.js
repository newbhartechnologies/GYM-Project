import js from '@eslint/js'
import tseslint from 'typescript-eslint'
import hooks from 'eslint-plugin-react-hooks'
import { defineConfig } from 'eslint/config'

export default defineConfig([
  { ignores: ['dist', 'public'] },
  { files: ['src/**/*.{ts,tsx}'], extends: [js.configs.recommended, ...tseslint.configs.recommended], plugins: { 'react-hooks': hooks }, rules: { ...hooks.configs.recommended.rules, 'no-undef': 'off' } },
])
