/* Deterministic sensitivity analysis, not calibrated probabilities or observed corpus counts. */
(function(root,factory){
 const model=factory();
 if(typeof module==='object'&&module.exports)module.exports=model;
 else root.MOBA_IMPACT=model;
})(typeof globalThis!=='undefined'?globalThis:this,function(){
 const VERSE_SLOTS=7957;
 const presets=Object.freeze({
   full:{screened:1,catalogue:1,pairsPerHour:180,perPartner:50,fullFollowup:true},
   conservative:{screened:0.25,catalogue:0,pairsPerHour:60,perPartner:5},
   middle:{screened:0.5,catalogue:0.25,pairsPerHour:120,perPartner:10},
   optimistic:{screened:0.75,catalogue:0.5,pairsPerHour:180,perPartner:20}
 });
 // Same inventory and quotas across all sensitivity cases. Values are illustrative assumptions,
 // not estimated probabilities. Independent verse acceptance avoids conflating audio and text.
 const sensitivityCases=Object.freeze({
  restricted:{screened:.25,catalogue:0,verseYield:0,pairsPerHour:60,perPartner:5,fullFollowup:true},
  partial:{screened:.50,catalogue:.25,verseYield:.25,pairsPerHour:120,perPartner:15,fullFollowup:true},
  ceiling:{...presets.full,verseYield:1}
 });
 const partnerIds=[1,2,3,4,5];
 function project(records,assumptions,targets,speakerPlan){
   const followup=assumptions.followup??1;if(!Number.isFinite(followup)||followup<0||followup>1)throw Error('Invalid follow-up fraction');
   if(![assumptions.screened,assumptions.catalogue].every(x=>Number.isFinite(x)&&x>=0&&x<=1)||![assumptions.pairsPerHour,assumptions.perPartner].every(x=>Number.isFinite(x)&&x>=0))throw Error('Invalid model assumptions');
   const verseYield=assumptions.verseYield??assumptions.catalogue;if(!Number.isFinite(verseYield)||verseYield<0||verseYield>1)throw Error('Invalid verse acceptance factor');
   const leads=speakerPlan?.leads??[];
   const fullLeadPlan=Boolean(assumptions.fullFollowup&&speakerPlan);
   const activePartnerIds=fullLeadPlan?[...new Set(leads.filter(x=>x.planned_speakers_at_full_followup>0).map(x=>x.record_id))]:assumptions.fullFollowup?records.filter(r=>['video','radio'].includes(r.cat)).map(r=>r.id):partnerIds;
   const speakerRows=fullLeadPlan?leads.map(x=>({...x,modeled_speakers:x.planned_speakers_at_full_followup*assumptions.perPartner/50*followup})):[];
   const rows=records.map(r=>{
     const hours=Number.isFinite(r.raw_runtime_seconds)&&Object.hasOwn(assumptions,r.runtime_basis)?r.raw_runtime_seconds/3600*assumptions[r.runtime_basis]*followup:null;
     const pairs=assumptions.fullFollowup
       ? r.id===16?VERSE_SLOTS*verseYield*followup:r.runtime_basis==='screened'&&hours!==null?hours*assumptions.pairsPerHour:null
       : hours===null?null:hours*assumptions.pairsPerHour;
     return {id:r.id,name:r.name,hours,pairs,speakers:activePartnerIds.includes(r.id)?fullLeadPlan?speakerRows.filter(x=>x.record_id===r.id).reduce((sum,x)=>sum+x.modeled_speakers,0):assumptions.perPartner*followup:null};
   });
   const raw=rows.reduce((a,r)=>({hours:a.hours+(r.hours??0),pairs:a.pairs+(r.pairs??0),speakers:a.speakers+(r.speakers??0)}),{hours:0,pairs:0,speakers:0});
   const totals={hours:raw.hours,pairs:Math.floor(raw.pairs),speakers:Math.floor(raw.speakers+1e-9)};
   const coverage={hours:100*totals.hours/targets.target_speech_hours,pairs:100*totals.pairs/targets.target_translated_pairs,speakers:100*totals.speakers/targets.target_speakers};
   return {rows,totals,coverage,partnerIds:activePartnerIds,speakerRows};
 }
 function dependencyComparison(records,targets,speakerPlan){
   const withReligion=project(records,{...presets.full,followup:1},targets,speakerPlan);
   const withoutReligion=project(records,{...presets.full,catalogue:0,verseYield:0,followup:1},targets,speakerPlan);
   return {withReligion,withoutReligion,dependence:Object.fromEntries(['hours','pairs'].map(k=>[k,100*(withReligion.totals[k]-withoutReligion.totals[k])/withReligion.totals[k]]))};
 }
 return {presets,sensitivityCases,partnerIds,VERSE_SLOTS,project,dependencyComparison};
});
