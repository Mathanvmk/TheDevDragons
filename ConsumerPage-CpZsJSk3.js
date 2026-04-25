import{A as e,C as t,D as n,E as r,H as i,L as a,O as o,P as s,n as c}from"./TraceChainContext-C4qi9dia.js";import"./BlockchainBadge-D_XFpz1A.js";import{t as l}from"./house-CPZTmPLo.js";import{t as u}from"./scan-Dj2hQxlo.js";import{t as d}from"./BatchJourney-B5Y6vWD8.js";import{i as f,o as p}from"./index-4vM-vrB1.js";import{t as m}from"./PageTitle-RJFimiHJ.js";import{t as h}from"./cryptoUtils-mRmyYVhx.js";var g=n(`map-pin`,[[`path`,{d:`M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0`,key:`1r0f0z`}],[`circle`,{cx:`12`,cy:`10`,r:`3`,key:`ilqhr7`}]]),_=n(`user`,[[`path`,{d:`M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2`,key:`975kel`}],[`circle`,{cx:`12`,cy:`7`,r:`4`,key:`17ys0d`}]]),v=i(a(),1),y=o();function b(){let n=s(),{addToast:i}=p(),{getBatchChain:a}=c(),o=new URLSearchParams(n.search).get(`batch`)?.toUpperCase()??``,[b,x]=(0,v.useState)(o),S=b||o,C=(0,v.useMemo)(()=>S?a(S.trim().toUpperCase()):null,[S,a]),[w,T]=(0,v.useState)({status:`pending`,message:``});(0,v.useEffect)(()=>{async function e(){if(!C?.batch){T({status:`pending`,message:``});return}T({status:`verifying`,message:`Verifying data integrity...`});try{let{batch:e,transitLog:t,processingLog:n,manufacturingLog:r}=C,i=!0,a=0,o=async(e,t,n)=>{if(!t)return!0;let r;if(n===`Origin`?r={sourceType:e.sourceType,herbName:e.herbName,latinName:e.latinName,productName:e.productName,formulationTarget:e.formulationTarget,actorId:e.actorId,weightKg:e.weightKg,quantityKg:e.quantityKg,gpsLat:e.gpsLat,gpsLong:e.gpsLong,harvestDate:e.harvestDate,daysSinceHarvest:e.daysSinceHarvest,organicCertified:e.organicCertified,pesticideUsed:e.pesticideUsed,moistureContentPct:e.moistureContentPct,notes:e.notes}:n===`Transit`?r={batchId:e.batchId,collectorId:e.collectorId,transitTimeHours:e.transitTimeHours,distanceKm:e.distanceKm,newWeightKg:e.newWeightKg,qualityCheck:e.qualityCheck,storageTempC:e.storageTempC,vehicleId:e.vehicleId,destination:e.destination,gpsLat:e.gpsLat,gpsLong:e.gpsLong}:n===`Processing`?r={batchId:e.batchId,processorId:e.processorId,processType:e.processType,startTime:e.startTime,endTime:e.endTime,processingTimeHours:e.processingTimeHours,inputWeightKg:e.inputWeightKg,outputWeightKg:e.outputWeightKg,temperature:e.temperature,moistureContentPct:e.moistureContentPct,qualityResult:e.qualityResult}:n===`Manufacturing`&&(r=e.qrPayload),r){let e=await h(r);return a++,e===t}return!0},s=[];await o(e,e.dataHash,`Origin`)||(i=!1,s.push(`Origin (Source)`)),t&&!await o(t,t.dataHash,`Transit`)&&(i=!1,s.push(`Transit (Collector)`)),n&&!await o(n,n.dataHash,`Processing`)&&(i=!1,s.push(`Processing (Unit)`)),r&&!await o(r,r.dataHash,`Manufacturing`)&&(i=!1,s.push(`Manufacturing (Final)`)),T(a===0?{status:`unknown`,message:`Legitimate Legacy Data (pre-blockchain)`}:i?{status:`verified`,message:`✓ Data Integrity Verified (Blockchain Proof Match)`}:{status:`failed`,message:`⚠️ TAMPERING DETECTED in stages: ${s.join(`, `)}`})}catch{T({status:`error`,message:`Error during integrity verification`})}}e()},[C]);function E(e){if(e.preventDefault(),!a(b.trim().toUpperCase())?.batch){i({type:`error`,title:`Batch not found`,message:`Check the QR payload or enter a valid batch ID.`});return}}return(0,y.jsxs)(`div`,{className:`page-shell`,children:[(0,y.jsx)(m,{title:`Consumer Verify`}),(0,y.jsxs)(`main`,{className:`app-content consumer-portal-layout`,children:[(0,y.jsxs)(`div`,{className:`main-inquiry-view`,children:[(0,y.jsxs)(`header`,{className:`page-header`,style:{display:`flex`,justifyContent:`space-between`,alignItems:`flex-start`},children:[(0,y.jsxs)(`div`,{children:[(0,y.jsxs)(`div`,{className:`eyebrow`,style:{display:`flex`,alignItems:`center`,gap:6},children:[(0,y.jsx)(t,{size:14,className:`text-accent`}),`TraceChain Verification`]}),(0,y.jsx)(`h1`,{className:`page-title`,children:`Seed-to-Shelf Transparency`}),(0,y.jsx)(`p`,{className:`page-subtitle`,children:`Enter your batch ID to unlock the cryptographically verified journey of your herbal supplement.`})]}),(0,y.jsxs)(e,{to:`/`,className:`ghost-button`,style:{display:`flex`,alignItems:`center`,gap:8,padding:`8px 16px`},children:[(0,y.jsx)(l,{size:18}),`Return Home`]})]}),(0,y.jsxs)(`form`,{className:`search-panel`,onSubmit:E,children:[(0,y.jsxs)(`label`,{className:`field-group`,children:[(0,y.jsx)(`span`,{className:`field-label`,children:`Verification Batch Code`}),(0,y.jsx)(`input`,{className:`text-input`,value:b,onChange:e=>x(e.target.value.toUpperCase()),placeholder:`e.g. TC-B5-2024`,style:{fontSize:`1.2rem`,padding:`16px`}})]}),(0,y.jsx)(`button`,{className:`button`,type:`submit`,style:{padding:`0 32px`},children:`Verify Integrity`})]}),w.message&&(0,y.jsx)(`div`,{className:`risk-banner ${w.status===`verified`?`risk-clean`:w.status===`failed`?`risk-danger`:``}`,style:{margin:`24px 0`,textAlign:`center`,fontWeight:800,padding:16,borderRadius:12,boxShadow:`var(--shadow-lg)`},children:w.message}),C?.batch?(0,y.jsx)(`div`,{style:{marginTop:24},children:(0,y.jsx)(d,{chain:C})}):(0,y.jsx)(`div`,{className:`empty-state`,style:{marginTop:40,background:`rgba(255,255,255,0.02)`,border:`1px dashed rgba(255,255,255,0.1)`},children:(0,y.jsxs)(`div`,{style:{opacity:.5},children:[(0,y.jsx)(u,{size:48,style:{marginBottom:12}}),(0,y.jsx)(`p`,{children:`Waiting for Batch ID lookup...`})]})})]}),C?.batch&&(0,y.jsx)(`aside`,{className:`profile-sidebar slide-in-right`,children:(0,y.jsxs)(`div`,{className:`sidebar-section`,children:[(0,y.jsx)(`div`,{className:`eyebrow`,children:`Supply Chain Profiles`}),(0,y.jsx)(`h3`,{className:`sidebar-title`,children:`Verified Stakeholders`}),(0,y.jsxs)(`div`,{className:`profile-card`,children:[(0,y.jsxs)(`div`,{className:`profile-header`,children:[(0,y.jsx)(`div`,{className:`profile-avatar`,children:(0,y.jsx)(_,{size:18})}),(0,y.jsxs)(`div`,{children:[(0,y.jsx)(`div`,{className:`profile-name`,children:`Vajramul Herb Farm`}),(0,y.jsx)(`div`,{className:`profile-role`,children:`Primary Source`})]})]}),(0,y.jsxs)(`div`,{className:`profile-stats`,children:[(0,y.jsxs)(`div`,{className:`stat-row`,children:[(0,y.jsx)(g,{size:14}),(0,y.jsx)(`span`,{children:`Mysuru, Karnataka, IN`})]}),(0,y.jsxs)(`div`,{className:`stat-row`,children:[(0,y.jsx)(t,{size:14,className:`text-accent`}),(0,y.jsxs)(`span`,{children:[`Organic Certified: `,C.batch.organicCertified?`Full`:`No`]})]})]}),(0,y.jsx)(`button`,{className:`mini-pill`,style:{marginTop:12,width:`100%`,background:`rgba(0,229,160,0.1)`,border:`1px solid rgba(0,229,160,0.2)`},children:`View Farm Profile`})]}),(0,y.jsxs)(`div`,{className:`profile-card`,children:[(0,y.jsxs)(`div`,{className:`profile-header`,children:[(0,y.jsx)(`div`,{className:`profile-avatar`,children:(0,y.jsx)(r,{size:18})}),(0,y.jsxs)(`div`,{children:[(0,y.jsx)(`div`,{className:`profile-name`,children:`Himalaya Bio-Labs`}),(0,y.jsx)(`div`,{className:`profile-role`,children:`Processing & Mfg`})]})]}),(0,y.jsxs)(`div`,{className:`profile-stats`,children:[(0,y.jsxs)(`div`,{className:`stat-row`,children:[(0,y.jsx)(g,{size:14}),(0,y.jsx)(`span`,{children:`Electronic City, Bengaluru`})]}),(0,y.jsxs)(`div`,{className:`stat-row`,children:[(0,y.jsx)(f,{size:14}),(0,y.jsx)(`span`,{children:`GMP Compliant Unit`})]})]})]}),(0,y.jsxs)(`div`,{className:`metric-item`,style:{background:`linear-gradient(135deg, rgba(0,229,160,0.1) 0%, rgba(31,41,55,0.2) 100%)`,marginTop:20},children:[(0,y.jsx)(`div`,{className:`eyebrow`,children:`Traceability Score`}),(0,y.jsx)(`div`,{style:{fontSize:`1.8rem`,fontWeight:900,color:`var(--accent)`},children:`100%`}),(0,y.jsx)(`div`,{className:`muted-text`,style:{fontSize:`0.72rem`},children:`Verified via Ethereum Sepolia`})]})]})})]}),(0,y.jsx)(`style`,{children:`
        .consumer-portal-layout {
          display: grid;
          grid-template-columns: 1fr 320px;
          gap: 32px;
          align-items: start;
        }
        @media (max-width: 1024px) {
          .consumer-portal-layout {
            grid-template-columns: 1fr;
          }
        }
        .profile-sidebar {
          position: sticky;
          top: 32px;
        }
        .sidebar-section {
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.08);
          border-radius: 24px;
          padding: 24px;
        }
        .sidebar-title {
          font-size: 1.25rem;
          font-weight: 700;
          margin-bottom: 24px;
          color: var(--text);
        }
        .profile-card {
          background: rgba(255, 255, 255, 0.02);
          border: 1px solid rgba(255, 255, 255, 0.05);
          border-radius: 18px;
          padding: 16px;
          margin-bottom: 16px;
        }
        .profile-header {
          display: flex;
          gap: 12px;
          margin-bottom: 12px;
        }
        .profile-avatar {
          width: 40px;
          height: 40px;
          background: var(--surface-light);
          border-radius: 12px;
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--accent);
        }
        .profile-name {
          font-weight: 700;
          font-size: 0.95rem;
          color: var(--text);
        }
        .profile-role {
          font-size: 0.75rem;
          color: var(--subtext);
          text-transform: uppercase;
          letter-spacing: 0.05em;
        }
        .stat-row {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 0.82rem;
          color: var(--subtext);
          margin-bottom: 6px;
        }
        .slide-in-right {
          animation: slideInRight 0.5s ease-out;
        }
        @keyframes slideInRight {
          from { transform: translateX(20px); opacity: 0; }
          to { transform: translateX(0); opacity: 1; }
        }
      `})]})}export{b as default};