import {suspects,sight,crimeHit} from './crimeTargets'
import {rangeTargets,smash007} from './station007'
import {strike,bots} from './municipal'
export const schema='bool',local=true
let scene
export function prepareValley(){return import('./valleyBuild.js').then(m=>{scene=m})}
export function realmOn(on){scene?.realmOn(on)}
export function site(p,dt){return scene?.site(p,dt)}
export function readSite(p,s,tell){scene?.readSite(p,s,tell)}
export function realmHit(p,X,Y,Z,r,n,strong,um,fire=false,only=null){if((p.voyage.seat?.at||p.at).space===21)return crimeHit(p,X,Y,Z,r,n,strong,um,only);if(p.at.space===15)return smash007(p,X,Y,Z,r,only);if(p.at.space===14)return strike(p,X,Y,Z,r,n,strong,um,fire,only);if(p.at.space===7||p.at.space===13)return wound(p,X,Y,Z,r,n,strong,um,only);return scene?.realmHit(p,X,Y,Z,r,n,strong,um,fire,only)||false}
export function targetRealm(p){if(p.at.space===21)return sight(p);if(p.at.space===15)return rangeTargets()[0];if(p.at.space===14)return bots()[0];if(p.at.space===7||p.at.space===13)return aimMob(p);return scene?.targetRealm(p)}
export function foes(){if(mainCamera?.at.space===21)return suspects(mainCamera.eye?.own);if(mainCamera?.at.space===15)return rangeTargets();if(mainCamera?.at.space===14)return bots();if(mainCamera?.at.space===7||mainCamera?.at.space===13)return mob();return scene?.foes()||[]}

import {mob,wound,aimMob} from './riot'
