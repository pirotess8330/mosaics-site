import assert from 'node:assert/strict';
export function releasePresentation(config) {
  const release=config.availability;
  assert(['prelaunch','released'].includes(release.state),'Unknown availability state');
  if(release.state==='prelaunch')return {label:'In development for Android',downloadUrl:null};
  const proof=release.verification;
  assert(proof?.httpStatus===200 && proof.finalUrl===release.googlePlayUrl,'Released state requires verified public Play destination');
  assert(/^\d{4}-\d{2}-\d{2}$/.test(proof.checkedAt) && !Number.isNaN(Date.parse(proof.checkedAt)) && new Date(proof.checkedAt).toISOString().slice(0,10)===proof.checkedAt,'Release verification date required');
  const store=new URL(release.googlePlayUrl);
  assert(store.origin==='https://play.google.com'&&store.pathname==='/store/apps/details'&&store.searchParams.get('id')===config.applicationId,'Store package identity must stay unchanged');
  return {label:'Available on Google Play',downloadUrl:release.googlePlayUrl};
}
