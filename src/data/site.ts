import config from './site.config.json';
import definitions from './routes.json';
import { releasePresentation } from './release.mjs';
export {config};
export const review=import.meta.env.SITE_MODE!=='production';
export const url=(path='')=>import.meta.env.BASE_URL+path.replace(/^\//,'');
export const availability=releasePresentation(config);
// Reserved routes, not approved marketing copy or a public homepage design.
export const routes=definitions;
export const visibleRoutes=()=>routes.filter(route=>review||(config.publication.approved&&route.contentApproved));
