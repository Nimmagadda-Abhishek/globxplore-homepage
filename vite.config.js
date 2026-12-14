import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import babel from '@rolldown/plugin-babel'
import { defineConfig } from 'vite'
import {siteOrigin,replaceHead} from './seo.mjs'
import {routeFor} from './src/routes.js'

// https://vite.dev/config/
export default defineConfig({
  devtools: {
    // Remove this `apply` property to enable devtools for build as well
    apply: 'serve',
  },
  plugins: [
    {
      name: 'development-page-metadata',
      apply: 'serve',
      transformIndexHtml(html,ctx){
        const path=new URL(ctx.originalUrl || ctx.path,'https://localhost').pathname
        return replaceHead(html,routeFor(path),siteOrigin(ctx.server.config.env.VITE_SITE_URL))
      }
    },
    react(),
    babel({ presets: [reactCompilerPreset()] })
  ],
})
