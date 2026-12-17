import media from './preview-media.json';
export const art=(id:string)=>{const asset=media.assets.find(a=>a.id===id);if(!asset)throw Error('Missing verified preview artwork: '+id);return {...asset,src:import.meta.env.BASE_URL+asset.derivatives[1].path.replace(/^\//,''),srcset:asset.derivatives.map(d=>`${import.meta.env.BASE_URL+d.path.replace(/^\//,'')} ${d.width}w`).join(', ')}};
export const worlds=[
 {id:'botanical',name:'Botanical',kicker:'An unfurling of wonder',title:'Art, in full bloom.',copy:'Flowers, delicate wings and luminous color. Explore the organic beauty of the Botanical collection.',art:'enchanted-iris-original',alt:'Completed Enchanted Iris mosaic: a violet iris, green leaves and golden ornamental detail',piece:'Enchanted Iris'},
 {id:'victorian',name:'Victorian',kicker:'The art of the exquisite',title:'Treasures worth lingering over.',copy:'Intricate objects, antique gold and sapphire. Discover the elaborate details of the Victorian collection.',art:'royal-perfume-flacon-original',alt:'Completed Royal Perfume Flacon mosaic in blue and antique-gold jewel tones',piece:'Royal Perfume Flacon'},
 {id:'vampiric',name:'Vampiric',kicker:'A darker kind of beautiful',title:'Let the night enchant you.',copy:'Crimson, amethyst and romantic shadows. Step into the richly detailed Vampiric collection.',art:'deaths-head-moth-original',alt:'Completed Death’s-head Moth mosaic with amethyst wings and ornate dark detail',piece:'Death’s-head Moth'}
];
export const finishes=[
 {id:'original',name:'Original Glass',art:'moonlit-dragon',note:'The original renderer artwork.'},
 {id:'smoke',name:'Smoke Glass',art:'moonlit-dragon-smoke',note:'The same Moonlit Dragon, rendered in Smoke Glass.'},
 {id:'liquid',name:'Liquid',art:'moonlit-dragon-liquid',note:'The same Moonlit Dragon, rendered in Liquid.'},
 {id:'swirling',name:'Swirling',art:'moonlit-dragon-swirling',note:'The same Moonlit Dragon, rendered in Swirling.'},
 {id:'specimen',name:'Specimen',art:'moonlit-dragon-specimen',note:'The same Moonlit Dragon, rendered in Specimen.'},
 {id:'agate',name:'Agate',art:'moonlit-dragon-agate',note:'The same Moonlit Dragon, rendered in Agate.'},
 {id:'foil',name:'Foil',art:'moonlit-dragon-foil',note:'The same Moonlit Dragon, rendered in Foil.'}
];
// One launch look. Future looks may override tokens and approved decoration paths;
// no visitor theme selector and no alternative game-art recoloring.
export const exhibition={id:'jeweled-floral',palette:{ink:'#080b23',amethyst:'#241037',gold:'#d9b46b',ivory:'#f8edd6'},hero:{background:'mosaic-background',left:'floral-left',right:'floral-right',wordmark:'title-wordmark',artworkApproved:true,executionApproved:false}};
