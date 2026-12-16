import {defineConfig} from 'astro/config';
export default defineConfig({site:'https://gildedgemmosaics.velvetandpixel.com',base:process.env.BASE_PATH||'/',trailingSlash:'always',output:'static'});
