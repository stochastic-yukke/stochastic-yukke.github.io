// @ts-check
import { defineConfig } from 'astro/config';
import remarkMath from 'remark-math';
import rehypeKatex from 'rehype-katex';

import mdx from '@astrojs/mdx';

// https://astro.build/config
export default defineConfig({
  site: 'https://stochastic-yukke.github.io',

  markdown: {
    shikiConfig: {
      theme: 'catppuccin-macchiato',
      wrap: false,
    },
    remarkPlugins: [remarkMath],
    rehypePlugins: [
      [
        rehypeKatex,
        {
          macros: {
            '\\N': '\\mathbb{N}',
            '\\Z': '\\mathbb{Z}',
            '\\Q': '\\mathbb{Q}',
            '\\R': '\\mathbb{R}',
            '\\C': '\\mathbb{C}',
            '\\F': '\\mathbb{F}',
            '\\Gal': '\\operatorname{Gal}',
            '\\Hom': '\\operatorname{Hom}',
            '\\id': '\\mathrm{id}',
            '\\im': '\\operatorname{im}',
            '\\ker': '\\operatorname{ker}',
            '\\rank': '\\operatorname{rank}',
            '\\tr': '\\operatorname{tr}',
            '\\det': '\\operatorname{det}',
            '\\divides': '\\mid',
            '\\ndivides': '\\nmid',
            '\\lcm': '\\operatorname{lcm}',
            '\\gcd': '\\operatorname{gcd}',
          },
        },
      ],
    ],
  },

  vite: {
    build: {
      cssCodeSplit: true,
      assetsInlineLimit: 4096,
      rollupOptions: {
        output: {
          manualChunks(id) {
            if (id.includes('@fontsource')) {
              return 'fonts';
            }
          }
        }
      }
    }
  },

  integrations: [mdx()]
});