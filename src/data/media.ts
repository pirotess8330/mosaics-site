import snapshot from './shared-media-manifest.json';
export const asset=(id:string|null)=>{
 if(!id)return null;
 const entry=snapshot.assets.find(a=>a.id===id);
 if(!entry)throw new Error('Asset must be registered in the shared VP media manifest: '+id);
 return entry;
};
export const media=snapshot;
