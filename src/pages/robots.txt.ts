import {config,review} from '../data/site';
export const GET=()=>new Response(!review&&config.publication.approved?`User-agent: *\nAllow: /\nSitemap: ${config.origin}/sitemap.xml\n`:'User-agent: *\nDisallow: /\n',{headers:{'Content-Type':'text/plain; charset=utf-8'}});
