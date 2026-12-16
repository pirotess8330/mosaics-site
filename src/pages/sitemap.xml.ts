import {config,routes,url,review} from '../data/site';
export const GET=()=>new Response('<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.filter(r=>!review&&r.contentApproved&&config.publication.approved).map(r=>`<url><loc>${config.origin+url(r.path)}</loc></url>`).join('')+'</urlset>',{headers:{'Content-Type':'application/xml'}});
