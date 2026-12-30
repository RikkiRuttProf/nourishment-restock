const {useState,useEffect,useCallback,useMemo}=React;

const CAMPUS = { name: "The Queen's Medical Center", logoUrl: "data:image/jpeg;base64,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" };

const ITEMS = [
  {id:3,name:"Melona Bars (box of 8)",vendor:"MeadowG",cat:"Frozen Snacks"},
  {id:4,name:"Vanilla Popsicle (box)",vendor:"MeadowG",cat:"Frozen Snacks"},
  {id:5,name:"Straw Popsicle (box)",vendor:"MeadowG",cat:"Frozen Snacks"},
  {id:6,name:"Ice Cream Cup, Choc (Bag)",vendor:"MeadowG",cat:"Frozen Snacks"},
  {id:7,name:"Ice Cream Cup, Van (Bag)",vendor:"MeadowG",cat:"Frozen Snacks"},
  {id:8,name:"Apple Fruit, 100 ct, Ea.",vendor:"Armstrong",cat:"Fresh Fruit"},
  {id:9,name:"Orange Fruit, 88ct, Ea.",vendor:"Armstrong",cat:"Fresh Fruit"},
  {id:10,name:"Chicken Broth (box)",vendor:"Hansen",cat:"Broth & Noodles"},
  {id:11,name:"Beef Broth (Box)",vendor:"Hansen",cat:"Broth & Noodles"},
  {id:12,name:"Vegetable Broth (Box)",vendor:"Hansen",cat:"Broth & Noodles"},
  {id:13,name:"Cup of Noodle, Chicken, Ea.",vendor:"Hansen",cat:"Broth & Noodles"},
  {id:14,name:"Cup o Noodle, Beef, Ea.",vendor:"Hansen",cat:"Broth & Noodles"},
  {id:15,name:"Prune Juice, 4 oz, Ea.",vendor:"Hansen",cat:"Juices & Dairy"},
  {id:16,name:"Orange Juice, IM, 4 oz, Ea.",vendor:"Hansen",cat:"Juices & Dairy"},
  {id:17,name:"Apple Juice, IM, 4 oz, Ea.",vendor:"Hansen",cat:"Juices & Dairy"},
  {id:18,name:"Pass OJ, IM, 4oz, Ea.",vendor:"Hansen",cat:"Juices & Dairy"},
  {id:19,name:"Cran Juice, IM, 4 oz., Ea.",vendor:"Hansen",cat:"Juices & Dairy"},
  {id:20,name:"Guava Nectar, IM, 4 oz, Ea.",vendor:"Hansen",cat:"Juices & Dairy"},
  {id:21,name:"1% Milk, hp, Ea.",vendor:"MeadowG",cat:"Juices & Dairy"},
  {id:22,name:"Applesauce Cup, Ea.",vendor:"Hansen",cat:"Soft Snacks"},
  {id:23,name:"Pudding, Choc, Ea.",vendor:"Hansen",cat:"Soft Snacks"},
  {id:24,name:"Pudding, Vanilla, Ea.",vendor:"Hansen",cat:"Soft Snacks"},
  {id:25,name:"SF Pudding, Choc., Ea.",vendor:"Hansen",cat:"Soft Snacks"},
  {id:26,name:"SF Pudding, Van., Ea.",vendor:"Hansen",cat:"Soft Snacks"},
  {id:27,name:"Jello Cup Straw (Or, Lime), Ea.",vendor:"Hansen",cat:"Soft Snacks"},
  {id:28,name:"SF Jello Cup Straw (Or, Lime), Ea.",vendor:"Hansen",cat:"Soft Snacks"},
  {id:29,name:"Egg Salad Sand (2 oz, leaf, brd)",vendor:"Hansen",cat:"Sandwiches"},
  {id:30,name:"Chicken Salad Sand (2oz, L, brd)",vendor:"Hansen",cat:"Sandwiches"},
  {id:31,name:"Turkey Sand (2oz, L, brd, Mayo)",vendor:"Hansen",cat:"Sandwiches"},
  {id:32,name:"Rotating House Sandwich",vendor:"Inhouse",cat:"Sandwiches"},
  {id:33,name:"Saltine Crackers (25ct bag)",vendor:"Hansen",cat:"Crackers & Dry Snacks"},
  {id:34,name:"LS Crackers (25 ct bag)",vendor:"Hansen",cat:"Crackers & Dry Snacks"},
  {id:35,name:"Graham Cracker, (25ct)",vendor:"Hansen",cat:"Crackers & Dry Snacks"},
  {id:36,name:"Nutri Grain Bars, Blueberry",vendor:"",cat:"Soft Snacks"},
  {id:37,name:"Nutri Grain Bars, Strawberry",vendor:"",cat:"Soft Snacks"},
  {id:38,name:"Starry Reg, 12 oz can, Ea.",vendor:"Pepsi",cat:"Canned Beverages"},
  {id:39,name:"Starry Diet, 12 oz can, Ea.",vendor:"Pepsi",cat:"Canned Beverages"},
  {id:40,name:"Pepsi Reg, 12 oz can, Ea.",vendor:"Pepsi",cat:"Canned Beverages"},
  {id:41,name:"Pepsi Diet, 12 oz can, Ea.",vendor:"Pepsi",cat:"Canned Beverages"},
  {id:42,name:"Gingerale, 12 oz can, Ea.",vendor:"Pepsi",cat:"Canned Beverages"},
  {id:43,name:"Gatorade, 20 oz btl, Ea.",vendor:"Pepsi",cat:"Canned Beverages"},
  {id:44,name:"Coffee Stick, Reg (100ct)",vendor:"Hansen",cat:"Drink Mix's"},
  {id:45,name:"Coffee Stick, Decaf (100 Ct)",vendor:"Hansen",cat:"Drink Mix's"},
  {id:46,name:"Thicken Water, Nectar, Ea.",vendor:"Hansen",cat:"Drink Mix's"},
  {id:47,name:"Thicken Water, Honey, Ea.",vendor:"Hansen",cat:"Drink Mix's"},
  {id:48,name:"Crystal Lite Pouch (box of 30)",vendor:"",cat:"Drink Mix's"},
  {id:49,name:"Teaspoons, IW (100 ct bag)",vendor:"KYD",cat:"Drink Mix's"},
];

const DEF_HIDDEN = {
  T10PP:[3,6,7,11,12,16,19,20,23,24,25,26,28,29,30,31,35,38,39,40,41,42,43,44,45],
  T10LD:[3,6,7,8,9,10,11,12,15,16,19,20,21,22,23,24,25,26,28,29,30,31,33,34,35,38,39,40,41,42,43,44,45],
  T9EWA:[3,4,5,6,7,8,9,10,11,12,13,14,16,19,20,25,26,28,29,30,31,33,35,38,39,40,41,42,43,44,45],
  T9DH:[3,4,5,6,7,8,9,10,11,12,13,14,16,19,20,25,26,28,29,30,31,33,35,38,39,40,41,42,43,44,45],
  T8EWA:[3,4,5,6,7,8,9,16,19,20,23,25,26,28,29,30,31,33,35,38,39,40,41,44,45],
  T8DH:[3,4,5,6,7,8,9,10,11,12,13,14,16,19,20,23,25,26,28,29,30,31,33,35,38,39,40,41,42,43,44,45],
  T7EWA:[4,5,6,7,8,9,10,11,12,13,14,19,20,23,24,28,29,30,31,33,35,38,39,41,42,43,44,45],
  T7DH:[3,6,7,8,9,10,11,12,13,14,19,20,28,29,30,31,33,35,38,39,42,43,44,45],
  T6EWA:[3,4,5,6,7,8,9,10,11,12,13,14,16,19,20,23,24,25,26,29,30,31,33,35,38,39,40,41,42,43,44,45],
  T6DH:[3,4,5,6,7,8,9,10,11,12,13,14,16,19,20,23,24,25,26,29,30,31,33,35,38,39,40,41,42,43,44,45],
  T5EWA:[3,4,5,6,7,8,9,10,11,12,13,14,16,19,20,25,26,28,29,30,31,33,35,38,39,41,42,43],
  T5DH:[3,4,5,6,7,8,9,10,11,12,13,14,16,19,20,25,26,28,29,30,31,33,35,38,39,41,42,43],
  T4B:[3,4,5,6,7,8,9,10,11,12,13,14,16,19,20,25,26,28,29,30,31,33,34,35,38,39,40,41,42,43,44,45],
  T4SICU:[3,4,5,6,7,8,9,10,11,12,13,14,16,19,20,25,26,28,29,30,31,33,34,35,38,39,40,41,42,43,44,45],
  T4NSICU:[3,4,5,6,7,8,9,10,11,12,13,14,16,19,20,25,26,28,29,30,31,33,34,35,38,39,40,41,42,43,44,45],
  T3CL:[3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46],
  T3PACU:[3,4,5,6,7,8,9,10,11,12,13,14,15,16,19,22,23,24,25,26,28,29,30,31,33,34,35,38,39,41,42,43,44,45,46],
  P7:[3,6,7,8,9,10,11,12,13,14,16,19,20,23,24,28,29,30,31,33,35,38,39,40,41,42,43,44,45],
  P6:[3,4,5,6,7,8,9,10,11,12,13,14,16,19,20,25,26,28,29,30,31,33,35,38,39,40,41,42,43,44,45],
  P5:[3,4,5,6,7,8,9,10,11,12,13,14,16,19,20,23,25,26,28,29,30,31,33,35,38,39,40,41,42,43,44,45],
  P4:[3,4,5,8,9,10,11,12,13,14,16,19,20,23,25,28,29,30,31,33,35,38,39,40,41,42,43,44,45],
  P2:[3,4,5,6,7,8,9,10,11,12,13,14,16,19,20,23,24,25,26,28,29,30,31,33,35,38,39,40,41,42,43,44,45],
  I2:[3,6,7,8,9,10,11,12,13,14,16,19,20,25,26,28,29,30,31,33,35,38,39,40,41,42,43,44,45],
  K3:[3,4,5,8,9,10,11,12,13,14,17,19,20,25,26,28,29,30,31,33,35,38,39,41,42,43,44,45],
  KIN3:[3,4,5,6,7,8,9,10,11,12,13,14,15,16,19,21,22,23,24,25,26,28,33,34,35,36,37,38,39,41,42,43,44,45,46],
  ERM:[3,4,5,6,7,8,9,10,11,12,13,14,15,16,19,20,21,22,23,25,26,28,29,30,31,35,36,37,38,39,40,41,42,43,44,45],
  ERP:[3,4,5,6,7,8,9,10,11,12,13,14,15,16,19,20,21,22,23,25,26,28,29,30,31,35,36,37,38,39,40,41,42,43,44,45],
  MAL1NS:[3,4,5,6,7,8,9,10,11,12,13,14,15,16,19,20,21,22,25,26,29,30,31,35,36,37,38,39,40,41,42,43,44,45],
  MAL1PS:[3,4,5,6,7,8,9,10,11,12,13,14,15,16,19,20,21,22,25,26,29,30,31,35,36,37,38,39,40,41,42,43,44,45],
  MAL2:[3,4,5,6,7,8,9,10,11,12,13,14,15,16,19,20,21,22,25,26,29,30,31,35,36,37,38,39,40,41,42,43,44,45],
  P2H:[3,4,5,6,7,8,9,10,11,12,13,14,15,16,19,20,21,23,24,25,26,27,29,30,31,33,34,36,37,38,39,40,41,42,43,44,45,46],
  T1IRU:[3,4,5,6,7,8,9,10,11,12,13,14,15,16,19,20,22,25,26,28,29,33,34,35,38,39,41,42,43,44,45],
  K4SS:[3,4,5,6,7,8,9,10,11,12,13,14,15,16,19,21,22,23,24,25,26,28,29,30,31,32,33,34,35,36,38,39,41,42,43,44,45,46],
  N3:[3,4,5,6,7,8,9,10,11,12,13,14,15,19,22,23,24,25,26,27,28,33,34,35,36,37,38,39,40,41,42,43,44,45,46],
  QEC:[3,4,5,6,7,8,9,10,11,12,13,14,15,16,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,35,36,37,38,39,40,41,42,43,44,45,46],
  SDS:[3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30,31,32,33,34,36,37,38,39,40,41,42,43,44,45,46],
  P3QH:[3,4,5,6,7,8,9,10,11,12,13,14,15,17,19,21,22,23,24,25,26,27,28,29,30,31,32,33,34,36,37,38,39,40,41,42,43,44,45,46],
  DC:[3,4,5,6,7,8,9,10,11,12,13,14,15,19,21,22,23,24,25,26,27,28,33,34,35,36,37,38,39,40,41,42,43,44,45,46],
};

const LOCATIONS = [
  {key:"T10PP",name:"Tower 10 Post Pardom",sheet:"T10 PP"},
  {key:"T10LD",name:"Tower 10 Labor & Delivery",sheet:"T10 L&D"},
  {key:"T9EWA",name:"Tower 9 Ewa",sheet:"T9 EWA"},{key:"T9DH",name:"Tower 9 Diamond Head",sheet:"T9 DH"},
  {key:"T8EWA",name:"Tower 8 Ewa",sheet:"T8 EWA"},{key:"T8DH",name:"Tower 8 Diamond Head",sheet:"T8 DH"},
  {key:"T7EWA",name:"Tower 7 Ewa",sheet:"T7 EWA"},{key:"T7DH",name:"Tower 7 Diamond Head",sheet:"T7 DH"},
  {key:"T6EWA",name:"Tower 6 Ewa",sheet:"T6 EWA"},{key:"T6DH",name:"Tower 6 Diamond Head",sheet:"T6 DH"},
  {key:"T5EWA",name:"Tower 5 Ewa",sheet:"T5 EWA"},{key:"T5DH",name:"Tower 5 Diamond Head",sheet:"T5 DH"},
  {key:"T4B",name:"Tower 4 B",sheet:"T4 B"},{key:"T4SICU",name:"Tower 4 SICU",sheet:"T4 C (SICU)"},{key:"T4NSICU",name:"Tower 4 NSICU",sheet:"T4 D (NSICU)"},
  {key:"T3CL",name:"Tower 3 - Closed",sheet:"T3 - CLosed"},{key:"T3PACU",name:"Tower 3 - PACU",sheet:"T3 PACU"},
  {key:"P7",name:"Pauahi 7",sheet:"Pauahi 7"},{key:"P6",name:"Pauahi 6 - Med Surg",sheet:"Pauahi 6 Med Surg"},
  {key:"P5",name:"Pauahi 5",sheet:"Pauahi 5"},{key:"P4",name:"Pauahi 4",sheet:"Pauahi 4"},{key:"P2",name:"Pauahi 2",sheet:"Pauahi 2"},
  {key:"I2",name:"Iolani 2",sheet:"Iolani 2"},{key:"K3",name:"Kamehameha 3",sheet:"Kam 3"},{key:"KIN3",name:"Kinau 3 - Pre Surgery",sheet:"KINAU 3"},
  {key:"ERM",name:"Emergency Room - Main ER",sheet:"Emergency Room - Main ER"},{key:"ERP",name:"Emergency Room - Psych",sheet:"Emergency Room - Psych"},
  {key:"MAL1NS",name:"Maluhia 1st - Nursing Station",sheet:" Maluhia 1 ER - Nurse Station"},{key:"MAL1PS",name:"Maluhia 1st - Psych",sheet:" Maluhia 1 ER - Psych"},
  {key:"MAL2",name:"Maluhia ER 2nd Flr",sheet:" Maluhia ER 2nd Flr"},{key:"P2H",name:"Pauahi 2 - Hemodialysis",sheet:"Pauahi 2 Hemo"},
  {key:"T1IRU",name:"Tower 1 - IRU",sheet:"T1 IRU"},{key:"K4SS",name:"Kamehameha 4 - Short Stay",sheet:"KAM 4"},
  {key:"N3",name:"Nalani 3 - CRU",sheet:"Nalani 3 CRU"},{key:"QEC",name:"Queen Emma Clinic",sheet:"QEC"},
  {key:"SDS",name:"Same Day Surgery",sheet:"SDS"},{key:"P3QH",name:"Pauahi 3 Queen's Heart",sheet:"Pauahi 3 Queens Heart"},
  {key:"DC",name:"Discharge Lounge",sheet:"Discharge Lounge"},
];

const DEF_PARS = {
  MAL1NS:{17:20,18:20,23:6,24:6,27:6,28:6,29:5,30:5,31:5,32:20,33:1,34:1,46:1},
  MAL1PS:{17:20,18:20,23:6,24:6,27:6,28:6,29:5,30:5,31:5,32:20,33:1,34:1,46:1},
  MAL2:{17:20,18:20,23:6,24:6,27:6,28:6,29:5,30:5,31:5,32:15,33:1,34:1,46:1},
};

const ADMIN_PIN = "1234"; // Change this to your preferred PIN

const DAYS=["SUN","MON","TUE","WED","THU","FRI","SAT"];
const MONTHS=["January","February","March","April","May","June","July","August","September","October","November","December"];
const CATS=["Frozen Snacks","Fresh Fruit","Broth & Noodles","Juices & Dairy","Soft Snacks","Sandwiches","Crackers & Dry Snacks","Canned Beverages","Drink Mix's"];
const CC={"Frozen Snacks":"#60a5fa","Fresh Fruit":"#34d399","Broth & Noodles":"#f59e0b","Juices & Dairy":"#a78bfa","Soft Snacks":"#fb923c","Sandwiches":"#f87171","Crackers & Dry Snacks":"#fbbf24","Canned Beverages":"#38bdf8","Drink Mix's":"#c084fc"};

function getWeeksForMonth(y,m){const ld=new Date(y,m+1,0).getDate();const ws=[];let s=1;while(s<=ld){const d=new Date(y,m,s);const e=d.getDay()===0?Math.min(s+6,ld):Math.min(s+(6-d.getDay()),ld);const ad=[];for(let i=s;i<=e;i++){const dt=new Date(y,m,i);ad.push({date:i,dayOfWeek:dt.getDay(),label:DAYS[dt.getDay()]});}ws.push({num:ws.length+1,startDate:s,endDate:e,activeDays:ad});s=e+1;}return ws;}

const PFX="nourish";
const dKey=(y,m,w,l)=>`${PFX}:${y}:${m}:${w}:${l}`;
const pKey=l=>`${PFX}:par:${l}`;
const hKey=l=>`${PFX}:hidden:${l}`;
const TMPL_KEY=`${PFX}:master-template`;
const MTMPL_KEY=`${PFX}:monthly-template`;

function App(){
  const [screen,setScreen]=useState("period");
  const [year,setYear]=useState(new Date().getFullYear());
  const [month,setMonth]=useState(new Date().getMonth());
  const [weekIdx,setWeekIdx]=useState(0);
  const [locKey,setLocKey]=useState(null);
  const [dayIdx,setDayIdx]=useState(0);
  const [entryData,setEntryData]=useState({});
  const [parData,setParData]=useState({});
  const [hiddenData,setHiddenData]=useState({});
  const [allWeekData,setAllWeekData]=useState({});
  const [saving,setSaving]=useState(false);
  const [toast,setToast]=useState(null);
  const [showActions,setShowActions]=useState(false);
  const [pinInput,setPinInput]=useState("");
  const [pinError,setPinError]=useState(false);
  const [adminSub,setAdminSub]=useState(null); // "items" | "pars" | null
  const [adminLoc,setAdminLoc]=useState(null);
  const [localPars,setLocalPars]=useState({});
  const [hasTemplate,setHasTemplate]=useState(false);
  const [hasMonthlyTmpl,setHasMonthlyTmpl]=useState(false);

  const weeks=useMemo(()=>getWeeksForMonth(year,month),[year,month]);
  const cw=weeks[weekIdx]||weeks[0];
  const loc=LOCATIONS.find(l=>l.key===locKey);

  const getHidden=useCallback((lk)=>hiddenData[lk]||DEF_HIDDEN[lk]||[],[hiddenData]);
  const visibleItems=useMemo(()=>loc?ITEMS.filter(it=>!getHidden(loc.key).includes(it.id)):[],[loc,getHidden]);

  // Load all hidden configs on mount
  useEffect(()=>{(async()=>{const h={};for(const l of LOCATIONS){try{const r=await storage.get(hKey(l.key));if(r?.value)h[l.key]=JSON.parse(r.value);}catch{}}setHiddenData(h);
    try{const t=await storage.get(TMPL_KEY);setHasTemplate(!!t?.value);}catch{setHasTemplate(false);}
    try{const t=await storage.get(MTMPL_KEY);setHasMonthlyTmpl(!!t?.value);}catch{setHasMonthlyTmpl(false);}
  })();},[]);

  useEffect(()=>{if(!locKey)return;(async()=>{try{const r=await storage.get(pKey(locKey));if(r?.value)setParData(JSON.parse(r.value));else setParData(DEF_PARS[locKey]||{});}catch{setParData(DEF_PARS[locKey]||{});}})();},[locKey]);
  useEffect(()=>{if(!locKey||!cw)return;(async()=>{try{const r=await storage.get(dKey(year,month,cw.num,locKey));if(r?.value)setEntryData(JSON.parse(r.value));else setEntryData({});}catch{setEntryData({});}})();},[locKey,year,month,cw?.num]);
  useEffect(()=>{if(!cw)return;(async()=>{const d={};for(const l of LOCATIONS){try{const r=await storage.get(dKey(year,month,cw.num,l.key));if(r?.value)d[l.key]=JSON.parse(r.value);}catch{}}setAllWeekData(d);})();},[year,month,cw?.num,screen]);
  useEffect(()=>{if(!adminLoc)return;(async()=>{try{const r=await storage.get(pKey(adminLoc));if(r?.value)setLocalPars(JSON.parse(r.value));else setLocalPars(DEF_PARS[adminLoc]||{});}catch{setLocalPars(DEF_PARS[adminLoc]||{});}})();},[adminLoc]);

  const showToast=m=>{setToast(m);setTimeout(()=>setToast(null),2200);};
  const saveData=useCallback(async()=>{if(!locKey||!cw)return;setSaving(true);try{await storage.set(dKey(year,month,cw.num,locKey),JSON.stringify(entryData));showToast("✓ Saved");}catch{showToast("Save failed");}setSaving(false);},[locKey,year,month,cw?.num,entryData]);

  const getInv=(id,dow)=>entryData?.[id]?.[dow]?.inv??"";
  const getStock=(id,dow)=>entryData?.[id]?.[dow]?.stock??"";
  const getOv=(id,dow)=>entryData?.[id]?.[dow]?.override??false;
  const getPar=id=>parData?.[id]??"";

  const setInv=(id,dow,val)=>{const v=val===""?"":Math.max(0,parseInt(val)||0);setEntryData(p=>{const n=JSON.parse(JSON.stringify(p));if(!n[id])n[id]={};if(!n[id][dow])n[id][dow]={};n[id][dow].inv=v;const par=parseInt(parData?.[id])||0;if(!n[id][dow].override&&par>0&&v!=="")n[id][dow].stock=Math.max(0,par-v);return n;});};
  const setStock=(id,dow,val)=>{const v=val===""?"":Math.max(0,parseInt(val)||0);setEntryData(p=>{const n=JSON.parse(JSON.stringify(p));if(!n[id])n[id]={};if(!n[id][dow])n[id][dow]={};n[id][dow].stock=v;n[id][dow].override=true;return n;});};

  const copyPrev=()=>{const ad=cw.activeDays[dayIdx];if(!ad||dayIdx<=0){showToast("No previous day");setShowActions(false);return;}const pd=cw.activeDays[dayIdx-1].dayOfWeek;setEntryData(p=>{const n=JSON.parse(JSON.stringify(p));for(const it of visibleItems){if(n[it.id]?.[pd]){if(!n[it.id])n[it.id]={};n[it.id][ad.dayOfWeek]={...n[it.id][pd]};}}return n;});showToast(`Copied ${DAYS[pd]} → ${DAYS[ad.dayOfWeek]}`);setShowActions(false);};
  const clearDay=()=>{const ad=cw.activeDays[dayIdx];if(!ad)return;setEntryData(p=>{const n=JSON.parse(JSON.stringify(p));for(const it of visibleItems){if(n[it.id])delete n[it.id][ad.dayOfWeek];}return n;});showToast(`Cleared ${DAYS[ad.dayOfWeek]}`);setShowActions(false);};
  const fillPars=()=>{const ad=cw.activeDays[dayIdx];if(!ad)return;setEntryData(p=>{const n=JSON.parse(JSON.stringify(p));for(const it of visibleItems){const par=parseInt(parData?.[it.id])||0;if(par>0){if(!n[it.id])n[it.id]={};n[it.id][ad.dayOfWeek]={inv:0,stock:par,override:false};}}return n;});showToast("Filled from par levels");setShowActions(false);};

  // Admin: save pars for a location
  const saveAdminPars=async(lk,pars)=>{try{await storage.set(pKey(lk),JSON.stringify(pars));showToast("✓ Pars saved");}catch{showToast("Save failed");}};
  // Admin: save hidden for a location
  const saveAdminHidden=async(lk,hidden)=>{try{await storage.set(hKey(lk),JSON.stringify(hidden));setHiddenData(p=>({...p,[lk]:hidden}));showToast("✓ Items updated");}catch{showToast("Save failed");}};

  // ── Template Import ──────────────────────────────────────
  const importTemplate=async(file)=>{
    try{
      const buf=await file.arrayBuffer();
      const b64=btoa(String.fromCharCode(...new Uint8Array(buf)));
      await storage.set(TMPL_KEY,b64);
      setHasTemplate(true);
      showToast("✓ Template imported");
    }catch(e){showToast("Import failed: "+e.message);}
  };

  // ── Excel Export ──────────────────────────────────────────
  // Column mapping: dayOfWeek → INV col letter, Stock col letter
  const DAY_COLS={0:["H","I"],1:["J","K"],2:["L","M"],3:["N","O"],4:["P","Q"],5:["R","S"],6:["T","U"]};
  const DATE_COLS=["I","K","M","O","Q","S","U"]; // date cells in row 1

  const exportWeeklyExcel=async()=>{
    showToast("Generating Excel...");

    // Load all location pars and data
    const allPars={};const allData={};
    for(const l of LOCATIONS){
      try{const r=await storage.get(pKey(l.key));allPars[l.key]=r?.value?JSON.parse(r.value):(DEF_PARS[l.key]||{});}catch{allPars[l.key]=DEF_PARS[l.key]||{};}
      try{const r=await storage.get(dKey(year,month,cw.num,l.key));allData[l.key]=r?.value?JSON.parse(r.value):{};}catch{allData[l.key]={};}
    }

    // Build date strings for active days
    const dayDates={};
    for(const ad of cw.activeDays) dayDates[ad.dayOfWeek]=`${month+1}/${ad.date}`;

    let wb;
    let usingTemplate=false;

    // Try loading stored template
    try{
      const tmplData=await storage.get(TMPL_KEY);
      if(tmplData?.value){
        const raw=atob(tmplData.value);
        const arr=new Uint8Array(raw.length);
        for(let i=0;i<raw.length;i++)arr[i]=raw.charCodeAt(i);
        wb=XLSX.read(arr,{type:"array"});
        usingTemplate=true;
      }
    }catch{}

    if(!usingTemplate){
      // Fallback: generate basic workbook
      wb=XLSX.utils.book_new();
      showToast("No template — generating basic export...");
    }

    if(usingTemplate){
      // ── Write data into template sheets ──

      // TEMPLATE tab: set month and dates in row 1
      const tmplWs=wb.Sheets["TEMPLATE"];
      if(tmplWs){
        // Month in merged E1:F1
        tmplWs["E1"]={t:"s",v:MONTHS[month]+" "+year};
        // Day-of-week dates in I1, K1, M1, O1, Q1, S1, U1
        for(let dow=0;dow<7;dow++){
          const col=DATE_COLS[dow];
          tmplWs[col+"1"]={t:"s",v:dayDates[dow]||""};
        }
      }

      // Each location tab: write Unit Pars (F), INV, and Stock
      for(const l of LOCATIONS){
        const ws=wb.Sheets[l.sheet];
        if(!ws)continue;
        const pars=allPars[l.key]||{};
        const data=allData[l.key]||{};

        for(const item of ITEMS){
          const r=item.id; // item.id matches the Excel row number (3-49)
          // Unit Pars → column F
          const parVal=pars[item.id];
          if(parVal!==undefined&&parVal!=="") ws["F"+r]={t:"n",v:parseInt(parVal)||0};

          // INV and Stock per day
          for(let dow=0;dow<7;dow++){
            const [invCol,stockCol]=DAY_COLS[dow];
            const inv=data[item.id]?.[dow]?.inv;
            const stock=data[item.id]?.[dow]?.stock;
            if(inv!==undefined&&inv!=="") ws[invCol+r]={t:"n",v:parseInt(inv)||0};
            if(stock!==undefined&&stock!=="") ws[stockCol+r]={t:"n",v:parseInt(stock)||0};
          }
        }
      }
    }else{
      // ── Fallback: build from scratch (simplified) ──
      for(const l of LOCATIONS){
        const data=allData[l.key]||{};const pars=allPars[l.key]||{};const hidden=getHidden(l.key);
        const rows=[["LOCATION: "+l.name,"","","","Month: "+MONTHS[month]+" "+year,"","",
          "SUN",dayDates[0]||"","MON",dayDates[1]||"","TUE",dayDates[2]||"","WED",dayDates[3]||"",
          "THU",dayDates[4]||"","FRI",dayDates[5]||"","SAT",dayDates[6]||"","Total"],
          ["ITEM","Vendor","SKU","Cost","Adj Cost","Unit Pars","Par Cost",
          "INV","Stock","INV","Stock","INV","Stock","INV","Stock","INV","Stock","INV","Stock","INV","Stock","Total Stock"]];
        for(const item of ITEMS){
          if(hidden.includes(item.id))continue;
          const row=[item.name,item.vendor,"","","",pars[item.id]||"",""];
          let tot=0;
          for(let dow=0;dow<7;dow++){
            const inv=data[item.id]?.[dow]?.inv??"";const stock=data[item.id]?.[dow]?.stock??"";
            row.push(inv,stock);if(typeof stock==="number")tot+=stock;
          }
          row.push(tot);rows.push(row);
        }
        const ws=XLSX.utils.aoa_to_sheet(rows);
        const tn=l.name.length>31?l.name.substring(0,31):l.name;
        XLSX.utils.book_append_sheet(wb,ws,tn);
      }
    }

    const mm=String(month+1).padStart(2,"0");
    const fileName=`${year}_${mm}-${MONTHS[month]}_Week_${cw.num}.xlsx`;
    XLSX.writeFile(wb,fileName);
    showToast("✓ Exported "+fileName);
  };

  // ── Monthly Template Import ──────────────────────────────
  const importMonthlyTemplate=async(file)=>{
    try{
      const buf=await file.arrayBuffer();
      const b64=btoa(String.fromCharCode(...new Uint8Array(buf)));
      await storage.set(MTMPL_KEY,b64);
      setHasMonthlyTmpl(true);
      showToast("✓ Monthly template imported");
    }catch(e){showToast("Import failed: "+e.message);}
  };

  // ── Monthly Summary Export ───────────────────────────────
  const WEEK_QTY_COLS=["B","D","F","H","J","L"]; // Week 1-6 qty columns
  const WEEK_COST_COLS=["C","E","G","I","K","M"]; // Week 1-6 cost columns

  const exportMonthlySummary=async()=>{
    showToast("Generating monthly summary...");
    const allWeeks=getWeeksForMonth(year,month);

    // Try reading item costs from stored weekly template
    let itemCosts={};
    try{
      const tmplData=await storage.get(TMPL_KEY);
      if(tmplData?.value){
        const raw=atob(tmplData.value);
        const arr=new Uint8Array(raw.length);
        for(let i=0;i<raw.length;i++)arr[i]=raw.charCodeAt(i);
        const twb=XLSX.read(arr,{type:"array"});
        const tws=twb.Sheets["TEMPLATE"];
        if(tws){
          for(let r=3;r<=49;r++){
            const cell=tws["E"+r];
            if(cell&&typeof cell.v==="number")itemCosts[r]=cell.v;
          }
        }
      }
    }catch{}

    // Load all weeks' data for every location
    const weekData={}; // weekData[weekNum][locKey] = {itemId: {dow: {inv,stock}}}
    for(const w of allWeeks){
      weekData[w.num]={};
      for(const l of LOCATIONS){
        try{
          const r=await storage.get(dKey(year,month,w.num,l.key));
          weekData[w.num][l.key]=r?.value?JSON.parse(r.value):{};
        }catch{weekData[w.num][l.key]={};}
      }
    }

    // Compute aggregates
    // Per location per week: total qty and cost
    const locWeekQty={}; // locWeekQty[locKey][weekNum]
    const locWeekCost={};
    // Per item per week: total qty and cost
    const itemWeekQty={}; // itemWeekQty[itemId][weekNum]
    const itemWeekCost={};

    for(const l of LOCATIONS){
      locWeekQty[l.key]={};locWeekCost[l.key]={};
      for(const w of allWeeks){
        let lq=0,lc=0;
        const data=weekData[w.num][l.key]||{};
        for(const item of ITEMS){
          let iq=0;
          for(let dow=0;dow<7;dow++){
            const s=data[item.id]?.[dow]?.stock;
            if(typeof s==="number"){iq+=s;lq+=s;}
          }
          const cost=(itemCosts[item.id]||0)*iq;
          lc+=cost;
          if(!itemWeekQty[item.id])itemWeekQty[item.id]={};
          if(!itemWeekCost[item.id])itemWeekCost[item.id]={};
          itemWeekQty[item.id][w.num]=(itemWeekQty[item.id][w.num]||0)+iq;
          itemWeekCost[item.id][w.num]=(itemWeekCost[item.id][w.num]||0)+cost;
        }
        locWeekQty[l.key][w.num]=lq;
        locWeekCost[l.key][w.num]=lc;
      }
    }

    let wb;let usingTmpl=false;

    // Try loading monthly template
    try{
      const mtData=await storage.get(MTMPL_KEY);
      if(mtData?.value){
        const raw=atob(mtData.value);
        const arr=new Uint8Array(raw.length);
        for(let i=0;i<raw.length;i++)arr[i]=raw.charCodeAt(i);
        wb=XLSX.read(arr,{type:"array"});
        usingTmpl=true;
      }
    }catch{}

    if(!usingTmpl) wb=XLSX.utils.book_new();

    if(usingTmpl){
      // Fill Location Cost Summary
      const lcs=wb.Sheets["Location Cost Summary"];
      if(lcs){
        lcs["B2"]={t:"s",v:MONTHS[month]};
        lcs["E2"]={t:"s",v:String(year)};
        // Date ranges in row 4
        for(let wi=0;wi<allWeeks.length&&wi<6;wi++){
          const w=allWeeks[wi];
          const col=WEEK_QTY_COLS[wi];
          lcs[col+"4"]={t:"s",v:`${month+1}/${w.startDate} - ${month+1}/${w.endDate}`};
        }
        // Location data rows 6-43
        for(let li=0;li<LOCATIONS.length;li++){
          const l=LOCATIONS[li];
          const r=6+li;
          for(let wi=0;wi<allWeeks.length&&wi<6;wi++){
            const w=allWeeks[wi];
            const qCol=WEEK_QTY_COLS[wi];
            const cCol=WEEK_COST_COLS[wi];
            lcs[qCol+r]={t:"n",v:locWeekQty[l.key][w.num]||0};
            lcs[cCol+r]={t:"n",v:Math.round((locWeekCost[l.key][w.num]||0)*100)/100};
          }
        }
      }

      // Fill Item Cost Summary
      const ics=wb.Sheets["Item Cost Summary"];
      if(ics){
        ics["B2"]={t:"s",v:MONTHS[month]};
        ics["E2"]={t:"s",v:String(year)};
        for(let wi=0;wi<allWeeks.length&&wi<6;wi++){
          const w=allWeeks[wi];
          const col=WEEK_QTY_COLS[wi];
          ics[col+"4"]={t:"s",v:`${month+1}/${w.startDate} - ${month+1}/${w.endDate}`};
        }
        // Item data rows 6-52 (47 items)
        for(let ii=0;ii<ITEMS.length;ii++){
          const item=ITEMS[ii];
          const r=6+ii;
          for(let wi=0;wi<allWeeks.length&&wi<6;wi++){
            const w=allWeeks[wi];
            const qCol=WEEK_QTY_COLS[wi];
            const cCol=WEEK_COST_COLS[wi];
            ics[qCol+r]={t:"n",v:itemWeekQty[item.id]?.[w.num]||0};
            ics[cCol+r]={t:"n",v:Math.round((itemWeekCost[item.id]?.[w.num]||0)*100)/100};
          }
        }
      }
    }else{
      // Fallback: generate basic summary
      const lRows=[["MONTHLY LOCATION COST SUMMARY — "+MONTHS[month]+" "+year],
        ["LOCATION",...allWeeks.flatMap(w=>["Wk"+w.num+" Qty","Wk"+w.num+" $"]),"TOTAL Qty","TOTAL $"]];
      for(const l of LOCATIONS){
        const row=[l.name];let tq=0,tc=0;
        for(const w of allWeeks){
          const q=locWeekQty[l.key][w.num]||0;const c=locWeekCost[l.key][w.num]||0;
          row.push(q,Math.round(c*100)/100);tq+=q;tc+=c;
        }
        row.push(tq,Math.round(tc*100)/100);lRows.push(row);
      }
      const lws=XLSX.utils.aoa_to_sheet(lRows);
      lws["!cols"]=[{wch:35},...Array(allWeeks.length*2+2).fill({wch:12})];
      XLSX.utils.book_append_sheet(wb,lws,"Location Cost Summary");

      const iRows=[["MONTHLY ITEM COST SUMMARY — "+MONTHS[month]+" "+year],
        ["ITEM",...allWeeks.flatMap(w=>["Wk"+w.num+" Qty","Wk"+w.num+" $"]),"TOTAL Qty","TOTAL $"]];
      for(const item of ITEMS){
        const row=[item.name];let tq=0,tc=0;
        for(const w of allWeeks){
          const q=itemWeekQty[item.id]?.[w.num]||0;const c=itemWeekCost[item.id]?.[w.num]||0;
          row.push(q,Math.round(c*100)/100);tq+=q;tc+=c;
        }
        row.push(tq,Math.round(tc*100)/100);iRows.push(row);
      }
      const iws=XLSX.utils.aoa_to_sheet(iRows);
      iws["!cols"]=[{wch:35},...Array(allWeeks.length*2+2).fill({wch:12})];
      XLSX.utils.book_append_sheet(wb,iws,"Item Cost Summary");
    }

    const mm=String(month+1).padStart(2,"0");
    const mFileName=`${year}_${mm}-${MONTHS[month]}_Monthly_Summary.xlsx`;
    XLSX.writeFile(wb,mFileName);
    showToast("✓ Exported "+mFileName);
  };

  const S={
    app:{fontFamily:"'Segoe UI',system-ui,sans-serif",background:"#f0f4f8",minHeight:"100vh",maxWidth:900,margin:"0 auto",display:"flex",flexDirection:"column"},
    header:{background:"linear-gradient(135deg,#1e3a5f 0%,#2d5a87 100%)",color:"#fff",padding:"16px 20px",display:"flex",alignItems:"center",gap:12,boxShadow:"0 2px 8px rgba(0,0,0,0.15)"},
    headerTitle:{fontSize:20,fontWeight:700,letterSpacing:"-0.5px"},
    headerSub:{fontSize:13,opacity:0.85,marginTop:2},
    logoWrap:{marginLeft:"auto",background:"#fff",borderRadius:10,padding:6,display:"flex",alignItems:"center",justifyContent:"center",flexShrink:0},
    logoImg:{height:40,width:"auto",maxWidth:100,objectFit:"contain",display:"block"},
    logoPlaceholder:{height:40,width:60,display:"flex",alignItems:"center",justifyContent:"center",fontSize:9,color:"#94a3b8",textAlign:"center"},
    backBtn:{background:"rgba(255,255,255,0.15)",border:"none",color:"#fff",borderRadius:8,padding:"8px 14px",fontSize:15,cursor:"pointer",fontWeight:600},
    body:{flex:1,padding:16,overflowY:"auto"},
    card:{background:"#fff",borderRadius:12,padding:20,marginBottom:12,boxShadow:"0 1px 4px rgba(0,0,0,0.08)"},
    sectionLabel:{fontSize:13,fontWeight:700,color:"#64748b",textTransform:"uppercase",letterSpacing:1,marginBottom:12},
    selectBtn:a=>({padding:"10px 18px",borderRadius:8,border:a?"2px solid #2d5a87":"2px solid #e2e8f0",background:a?"#e8f0fe":"#fff",color:a?"#1e3a5f":"#334155",fontWeight:a?700:500,fontSize:14,cursor:"pointer"}),
    locRow:h=>({display:"flex",alignItems:"center",padding:"14px 16px",borderRadius:10,marginBottom:6,background:h?"#f0fdf4":"#fff",border:"1px solid "+(h?"#bbf7d0":"#e2e8f0"),cursor:"pointer",gap:12}),
    locDot:h=>({width:10,height:10,borderRadius:"50%",background:h?"#22c55e":"#cbd5e1",flexShrink:0}),
    dayTab:(a,act)=>({flex:1,padding:"10px 0",textAlign:"center",fontWeight:a?700:500,fontSize:13,borderBottom:a?"3px solid #2d5a87":"3px solid transparent",color:act?(a?"#1e3a5f":"#475569"):"#cbd5e1",cursor:act?"pointer":"default",background:a?"#e8f0fe":"transparent",borderRadius:"8px 8px 0 0"}),
    itemRow:{display:"flex",alignItems:"center",padding:"10px 0",borderBottom:"1px solid #f1f5f9",gap:8},
    catBadge:c=>({display:"inline-block",width:4,height:32,borderRadius:2,background:c,flexShrink:0}),
    itemName:{flex:1,fontSize:14,fontWeight:500,color:"#1e293b",lineHeight:1.3,minWidth:0},
    input:hl=>({width:52,padding:"8px 2px",textAlign:"center",borderRadius:8,fontSize:16,fontWeight:600,border:`2px solid ${hl?"#f59e0b":"#e2e8f0"}`,background:hl?"#fffbeb":"#f8fafc",outline:"none",color:"#1e293b"}),
    parLabel:{width:52,textAlign:"center",fontSize:15,fontWeight:700,color:"#1e3a5f",padding:"8px 2px"},
    saveBar:{position:"sticky",bottom:0,padding:"12px 16px",background:"#fff",borderTop:"1px solid #e2e8f0",display:"flex",gap:12,alignItems:"center"},
    saveBtn:{background:"linear-gradient(135deg,#1e3a5f,#2d5a87)",color:"#fff",border:"none",borderRadius:10,padding:"14px 32px",fontSize:16,fontWeight:700,cursor:"pointer",boxShadow:"0 2px 8px rgba(30,58,95,0.3)"},
    actionBtn:{background:"#f1f5f9",border:"1px solid #e2e8f0",borderRadius:10,padding:"14px 16px",fontSize:14,fontWeight:600,cursor:"pointer",color:"#334155",width:"100%",textAlign:"left"},
    actionMenu:{position:"fixed",bottom:0,left:0,right:0,background:"#fff",borderRadius:"16px 16px 0 0",boxShadow:"0 -4px 20px rgba(0,0,0,0.15)",padding:"20px 16px",zIndex:100,maxWidth:900,margin:"0 auto"},
    overlay:{position:"fixed",inset:0,background:"rgba(0,0,0,0.3)",zIndex:99},
    toast:{position:"fixed",bottom:80,left:"50%",transform:"translateX(-50%)",background:"#1e3a5f",color:"#fff",padding:"10px 24px",borderRadius:10,fontSize:14,fontWeight:600,boxShadow:"0 4px 12px rgba(0,0,0,0.2)",zIndex:999},
    monthGrid:{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:8},
    weekCard:a=>({padding:"14px 16px",borderRadius:10,cursor:"pointer",marginBottom:6,border:a?"2px solid #2d5a87":"2px solid #e2e8f0",background:a?"#e8f0fe":"#fff"}),
    yearNav:{display:"flex",alignItems:"center",gap:16,justifyContent:"center",marginBottom:16},
    yearBtn:{background:"#e2e8f0",border:"none",borderRadius:8,padding:"8px 16px",fontSize:18,fontWeight:700,cursor:"pointer",color:"#334155"},
    yearLabel:{fontSize:28,fontWeight:800,color:"#1e3a5f"},
    toggle:on=>({width:44,height:24,borderRadius:12,background:on?"#22c55e":"#cbd5e1",position:"relative",cursor:"pointer",transition:"background 0.2s",flexShrink:0,border:"none"}),
    toggleDot:on=>({width:20,height:20,borderRadius:10,background:"#fff",position:"absolute",top:2,left:on?22:2,transition:"left 0.2s",boxShadow:"0 1px 3px rgba(0,0,0,0.2)"}),
    pinBox:{width:200,padding:"14px",fontSize:24,textAlign:"center",borderRadius:10,border:"2px solid #e2e8f0",letterSpacing:8,outline:"none"},
  };

  const Logo=()=>(<div style={S.logoWrap}>{CAMPUS.logoUrl?<img src={CAMPUS.logoUrl} alt={CAMPUS.name} style={S.logoImg}/>:<div style={S.logoPlaceholder}>LOGO</div>}</div>);

  // ── PIN Entry ──
  if(screen==="pin") return(
    <div style={S.app}>
      <div style={S.header}><button style={S.backBtn} onClick={()=>{setScreen("period");setPinInput("");setPinError(false);}}>← Back</button><div style={{flex:1}}><div style={S.headerTitle}>Admin Access</div><div style={S.headerSub}>Enter PIN to continue</div></div><Logo/></div>
      <div style={S.body}>
        <div style={{...S.card,textAlign:"center",paddingTop:40,paddingBottom:40}}>
          <div style={{fontSize:15,color:"#64748b",marginBottom:20}}>Enter admin PIN</div>
          <input type="password" inputMode="numeric" maxLength={6} style={{...S.pinBox,borderColor:pinError?"#dc2626":"#e2e8f0"}} value={pinInput} onChange={e=>{setPinInput(e.target.value);setPinError(false);}} onKeyDown={e=>{if(e.key==="Enter"){if(pinInput===ADMIN_PIN){setScreen("admin");setPinInput("");setPinError(false);}else setPinError(true);}}}/>
          {pinError&&<div style={{color:"#dc2626",fontSize:13,marginTop:8}}>Incorrect PIN</div>}
          <button style={{...S.saveBtn,marginTop:20}} onClick={()=>{if(pinInput===ADMIN_PIN){setScreen("admin");setPinInput("");setPinError(false);}else setPinError(true);}}>Unlock</button>
        </div>
      </div>
      {toast&&<div style={S.toast}>{toast}</div>}
    </div>
  );

  // ── Admin Hub ──
  if(screen==="admin"&&!adminSub) return(
    <div style={S.app}>
      <div style={S.header}><button style={S.backBtn} onClick={()=>setScreen("period")}>← Back</button><div style={{flex:1}}><div style={S.headerTitle}>Admin Settings</div><div style={S.headerSub}>Manage items & par levels</div></div><Logo/></div>
      <div style={S.body}>
        <div style={S.card}>
          <button style={{...S.actionBtn,marginBottom:8}} onClick={()=>setAdminSub("items")}>
            <span style={{fontSize:18}}>📋</span> Manage Item Visibility
            <div style={{fontSize:12,color:"#94a3b8",fontWeight:400,marginTop:2}}>Show/hide items per location</div>
          </button>
          <button style={S.actionBtn} onClick={()=>setAdminSub("pars")}>
            <span style={{fontSize:18}}>📦</span> Manage Par Levels
            <div style={{fontSize:12,color:"#94a3b8",fontWeight:400,marginTop:2}}>Set par quantities per location</div>
          </button>
        </div>
        <div style={S.card}>
          <div style={S.sectionLabel}>Excel Template</div>
          <div style={{display:"flex",alignItems:"center",gap:12,marginBottom:12}}>
            <div style={{width:12,height:12,borderRadius:"50%",background:hasTemplate?"#22c55e":"#f59e0b",flexShrink:0}}/>
            <div style={{fontSize:14,color:"#334155"}}>{hasTemplate?"Master template loaded":"No template imported — exports will use basic format"}</div>
          </div>
          <label style={{...S.actionBtn,display:"block",textAlign:"center",cursor:"pointer"}}>
            <span style={{fontSize:18}}>📄</span> {hasTemplate?"Replace":"Import"} Weekly Template (.xlsx)
            <div style={{fontSize:12,color:"#94a3b8",fontWeight:400,marginTop:2}}>Upload your master Weekly_Template.xlsx</div>
            <input type="file" accept=".xlsx,.xls" style={{display:"none"}} onChange={e=>{if(e.target.files?.[0])importTemplate(e.target.files[0]);e.target.value="";}}/>
          </label>
          <div style={{marginTop:12,display:"flex",alignItems:"center",gap:12}}>
            <div style={{width:12,height:12,borderRadius:"50%",background:hasMonthlyTmpl?"#22c55e":"#f59e0b",flexShrink:0}}/>
            <div style={{fontSize:14,color:"#334155"}}>{hasMonthlyTmpl?"Monthly summary template loaded":"No monthly template imported"}</div>
          </div>
          <label style={{...S.actionBtn,display:"block",textAlign:"center",cursor:"pointer",marginTop:8}}>
            <span style={{fontSize:18}}>📊</span> {hasMonthlyTmpl?"Replace":"Import"} Monthly Summary Template (.xlsx)
            <div style={{fontSize:12,color:"#94a3b8",fontWeight:400,marginTop:2}}>Upload your Monthly_Summary_Template.xlsx</div>
            <input type="file" accept=".xlsx,.xls" style={{display:"none"}} onChange={e=>{if(e.target.files?.[0])importMonthlyTemplate(e.target.files[0]);e.target.value="";}}/>
          </label>
        </div>
        <div style={{fontSize:12,color:"#94a3b8",textAlign:"center",marginTop:8}}>PIN: can be changed in app code (ADMIN_PIN)</div>
      </div>
      {toast&&<div style={S.toast}>{toast}</div>}
    </div>
  );

  // ── Admin: Location picker (for items or pars) ──
  if(screen==="admin"&&adminSub&&!adminLoc) return(
    <div style={S.app}>
      <div style={S.header}><button style={S.backBtn} onClick={()=>setAdminSub(null)}>← Back</button><div style={{flex:1}}><div style={S.headerTitle}>{adminSub==="items"?"Item Visibility":"Par Levels"}</div><div style={S.headerSub}>Select location to manage</div></div><Logo/></div>
      <div style={S.body}>
        {LOCATIONS.map(l=>{const h=getHidden(l.key);const vis=ITEMS.length-h.length;return(
          <div key={l.key} style={S.locRow(false)} onClick={()=>setAdminLoc(l.key)}>
            <div style={{flex:1}}><div style={{fontWeight:600,fontSize:15,color:"#1e293b"}}>{l.name}</div><div style={{fontSize:12,color:"#94a3b8"}}>{vis} / {ITEMS.length} items active</div></div>
            <div style={{fontSize:20,color:"#cbd5e1"}}>›</div>
          </div>);})}
      </div>
      {toast&&<div style={S.toast}>{toast}</div>}
    </div>
  );

  // ── Admin: Item Visibility Toggles ──
  if(screen==="admin"&&adminSub==="items"&&adminLoc){
    const locName=LOCATIONS.find(l=>l.key===adminLoc)?.name;
    const hidden=getHidden(adminLoc);
    const toggleItem=(id)=>{const newH=hidden.includes(id)?hidden.filter(x=>x!==id):[...hidden,id].sort((a,b)=>a-b);saveAdminHidden(adminLoc,newH);};
    let currentCat="";
    return(
      <div style={S.app}>
        <div style={S.header}><button style={S.backBtn} onClick={()=>setAdminLoc(null)}>← Back</button><div style={{flex:1}}><div style={S.headerTitle}>{locName}</div><div style={S.headerSub}>Toggle items on/off</div></div><Logo/></div>
        <div style={S.body}>
          <div style={{fontSize:12,color:"#64748b",marginBottom:12}}>{ITEMS.length-hidden.length} of {ITEMS.length} items active</div>
          {ITEMS.map(item=>{const on=!hidden.includes(item.id);const showCat=item.cat!==currentCat;if(showCat)currentCat=item.cat;return(
            <div key={item.id}>
              {showCat&&<div style={{fontSize:12,fontWeight:700,color:CC[item.cat],textTransform:"uppercase",marginTop:16,marginBottom:8,letterSpacing:0.5}}>{item.cat}</div>}
              <div style={{display:"flex",alignItems:"center",padding:"10px 0",borderBottom:"1px solid #f1f5f9",gap:12}}>
                <div style={S.catBadge(CC[item.cat]||"#94a3b8")}/>
                <div style={{flex:1,fontSize:14,color:on?"#1e293b":"#94a3b8",fontWeight:500,textDecoration:on?"none":"line-through"}}>{item.name}</div>
                <button style={S.toggle(on)} onClick={()=>toggleItem(item.id)}><div style={S.toggleDot(on)}/></button>
              </div>
            </div>);})}
        </div>
        {toast&&<div style={S.toast}>{toast}</div>}
      </div>);
  }

  // ── Admin: Par Level Editor ──
  if(screen==="admin"&&adminSub==="pars"&&adminLoc){
    const locName=LOCATIONS.find(l=>l.key===adminLoc)?.name;
    const hidden=getHidden(adminLoc);
    const vis=ITEMS.filter(it=>!hidden.includes(it.id));
    const setP=(id,val)=>{const v=val===""?"":Math.max(0,parseInt(val)||0);setLocalPars(p=>({...p,[id]:v}));};
    let currentCat="";
    return(
      <div style={S.app}>
        <div style={S.header}><button style={S.backBtn} onClick={()=>setAdminLoc(null)}>← Back</button><div style={{flex:1}}><div style={S.headerTitle}>{locName}</div><div style={S.headerSub}>Set par levels for active items</div></div><Logo/></div>
        <div style={{...S.body,paddingBottom:80}}>
          {vis.map(item=>{const showCat=item.cat!==currentCat;if(showCat)currentCat=item.cat;return(
            <div key={item.id}>
              {showCat&&<div style={{fontSize:12,fontWeight:700,color:CC[item.cat],textTransform:"uppercase",marginTop:16,marginBottom:8,letterSpacing:0.5}}>{item.cat}</div>}
              <div style={{display:"flex",alignItems:"center",padding:"10px 0",borderBottom:"1px solid #f1f5f9",gap:12}}>
                <div style={S.catBadge(CC[item.cat]||"#94a3b8")}/>
                <div style={{flex:1,fontSize:14,fontWeight:500,color:"#1e293b"}}>{item.name}</div>
                <input type="number" inputMode="numeric" min="0" style={{...S.input(false),width:60,fontSize:16}} value={localPars[item.id]??""} placeholder="–" onFocus={e=>e.target.select()} onChange={e=>setP(item.id,e.target.value)}/>
              </div>
            </div>);})}
        </div>
        <div style={S.saveBar}>
          <div style={{flex:1}}/>
          <button style={S.saveBtn} onClick={()=>saveAdminPars(adminLoc,localPars)}>Save Par Levels</button>
        </div>
        {toast&&<div style={S.toast}>{toast}</div>}
      </div>);
  }

  // ── Period Selection ──
  if(screen==="period") return(
    <div style={S.app}>
      <div style={S.header}><div style={{flex:1}}><div style={S.headerTitle}>Unit Nourishment Restock</div><div style={S.headerSub}>Select period to begin</div></div><Logo/></div>
      <div style={S.body}>
        <div style={S.card}><div style={S.sectionLabel}>Year</div><div style={S.yearNav}><button style={S.yearBtn} onClick={()=>setYear(y=>y-1)}>‹</button><span style={S.yearLabel}>{year}</span><button style={S.yearBtn} onClick={()=>setYear(y=>y+1)}>›</button></div></div>
        <div style={S.card}><div style={S.sectionLabel}>Month</div><div style={S.monthGrid}>{MONTHS.map((m,i)=>(<button key={m} style={S.selectBtn(month===i)} onClick={()=>{setMonth(i);setWeekIdx(0);}}>{m.slice(0,3)}</button>))}</div></div>
        <div style={S.card}><div style={S.sectionLabel}>Week</div>{weeks.map((w,i)=>(<div key={i} style={S.weekCard(weekIdx===i)} onClick={()=>setWeekIdx(i)}><div style={{fontWeight:700,fontSize:15,color:"#1e3a5f"}}>Week {w.num}</div><div style={{fontSize:13,color:"#64748b",marginTop:2}}>{MONTHS[month].slice(0,3)} {w.startDate} – {w.endDate}{" "}<span style={{color:"#94a3b8"}}>({w.activeDays.map(d=>d.label).join(", ")})</span></div></div>))}</div>
        <div style={{display:"flex",gap:8,marginTop:8}}>
          <button style={{...S.saveBtn,flex:1}} onClick={()=>setScreen("locations")}>Continue to Locations →</button>
          <button style={{background:"#f1f5f9",border:"1px solid #e2e8f0",borderRadius:10,padding:"14px 18px",fontSize:14,cursor:"pointer",color:"#64748b",fontWeight:600}} onClick={()=>{setPinInput("");setPinError(false);setAdminSub(null);setAdminLoc(null);setScreen("pin");}}>⚙ Admin</button>
        </div>
        <button style={{width:"100%",marginTop:8,background:"#f1f5f9",border:"1px solid #e2e8f0",borderRadius:10,padding:"14px 16px",fontSize:14,cursor:"pointer",color:"#334155",fontWeight:600,textAlign:"center"}} onClick={exportMonthlySummary}>
          📊 Export {MONTHS[month]} {year} Monthly Summary
        </button>
        <div style={{fontSize:11,color:"#94a3b8",textAlign:"center",marginTop:4}}>
          {hasMonthlyTmpl?"Using monthly template":"No monthly template — basic format (import in Admin)"}
        </div>
      </div>
      {toast&&<div style={S.toast}>{toast}</div>}
    </div>
  );

  // ── Location Selection ──
  if(screen==="locations") return(
    <div style={S.app}>
      <div style={S.header}><button style={S.backBtn} onClick={()=>setScreen("period")}>← Back</button><div style={{flex:1}}><div style={S.headerTitle}>Select Location</div><div style={S.headerSub}>{MONTHS[month]} {year} — Week {cw.num} ({month+1}/{cw.startDate}–{cw.endDate})</div></div><Logo/></div>
      <div style={S.body}>
        <div style={S.sectionLabel}>{LOCATIONS.length} Locations · <span style={{color:"#22c55e"}}>●</span> = has data</div>
        {LOCATIONS.map(l=>{const hd=!!allWeekData[l.key]&&Object.keys(allWeekData[l.key]).length>0;const ic=ITEMS.filter(it=>!getHidden(l.key).includes(it.id)).length;return(
          <div key={l.key} style={S.locRow(hd)} onClick={()=>{setLocKey(l.key);setDayIdx(0);setScreen("entry");}}>
            <div style={S.locDot(hd)}/><div style={{flex:1}}><div style={{fontWeight:600,fontSize:15,color:"#1e293b"}}>{l.name}</div><div style={{fontSize:12,color:"#94a3b8"}}>{ic} items</div></div><div style={{fontSize:20,color:"#cbd5e1"}}>›</div>
          </div>);})}
        <div style={{marginTop:16,padding:"4px 0"}}>
          <button style={{...S.saveBtn,width:"100%",display:"flex",alignItems:"center",justifyContent:"center",gap:8}} onClick={exportWeeklyExcel}>
            📥 Export Week {cw.num} to Excel
          </button>
          <div style={{fontSize:11,color:"#94a3b8",textAlign:"center",marginTop:6}}>
            {hasTemplate?"Using master template — full formatting preserved":"No template imported — basic format (import in Admin)"}
          </div>
        </div>
      </div>
      {toast&&<div style={S.toast}>{toast}</div>}
    </div>
  );

  // ── Data Entry ──
  if(screen==="entry"&&loc){
    const ad=cw.activeDays[dayIdx]||cw.activeDays[0];
    const ec=visibleItems.filter(it=>getInv(it.id,ad?.dayOfWeek)!=="").length;
    return(
      <div style={S.app}>
        <div style={S.header}><button style={S.backBtn} onClick={async()=>{await saveData();setScreen("locations");}}>← Save & Back</button><div style={{flex:1}}><div style={S.headerTitle}>{loc.name}</div><div style={S.headerSub}>Week {cw.num} · {MONTHS[month].slice(0,3)} {cw.startDate}–{cw.endDate}, {year}</div></div><Logo/></div>
        <div style={{display:"flex",background:"#fff",borderBottom:"1px solid #e2e8f0",padding:"0 4px"}}>
          {DAYS.map((d,di)=>{const isA=cw.activeDays.some(x=>x.dayOfWeek===di);const isSel=ad?.dayOfWeek===di;const ai=cw.activeDays.findIndex(x=>x.dayOfWeek===di);return(
            <div key={d} style={S.dayTab(isSel,isA)} onClick={()=>{if(isA&&ai>=0)setDayIdx(ai);}}><div>{d}</div>{isA&&<div style={{fontSize:11,color:"#94a3b8"}}>{month+1}/{cw.activeDays.find(x=>x.dayOfWeek===di)?.date}</div>}</div>);})}
        </div>
        <div style={{...S.body,paddingBottom:80}}>
          <div style={{display:"flex",alignItems:"center",padding:"8px 0",borderBottom:"2px solid #e2e8f0",marginBottom:4}}>
            <div style={{width:8}}/><div style={{flex:1,fontSize:12,fontWeight:700,color:"#64748b"}}>ITEM</div>
            <div style={{width:58,textAlign:"center",fontSize:10,fontWeight:700,color:"#64748b"}}>PAR</div>
            <div style={{width:58,textAlign:"center",fontSize:10,fontWeight:700,color:"#64748b"}}>INV</div>
            <div style={{width:58,textAlign:"center",fontSize:10,fontWeight:800,color:"#2d5a87"}}>STOCK</div>
          </div>
          {visibleItems.map(item=>{const par=getPar(item.id);const inv=getInv(item.id,ad?.dayOfWeek);const stock=getStock(item.id,ad?.dayOfWeek);const isOv=getOv(item.id,ad?.dayOfWeek);
            const calc=par!==""&&inv!==""?Math.max(0,(parseInt(par)||0)-(parseInt(inv)||0)):"";const disp=stock!==""?stock:calc;
            return(<div key={item.id} style={S.itemRow}>
              <div style={S.catBadge(CC[item.cat]||"#94a3b8")}/>
              <div style={S.itemName}><div style={{overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{item.name}</div>{item.vendor&&<div style={{fontSize:11,color:"#94a3b8"}}>{item.vendor}</div>}</div>
              <div style={{width:58}}><div style={S.parLabel}>{par!==""?par:"–"}</div></div>
              <div style={{width:58}}><input type="number" inputMode="numeric" min="0" style={S.input(false)} value={inv} placeholder="–" onFocus={e=>e.target.select()} onChange={e=>setInv(item.id,ad?.dayOfWeek,e.target.value)}/></div>
              <div style={{width:58}}><input type="number" inputMode="numeric" min="0" style={S.input(isOv)} value={disp} placeholder="–" onFocus={e=>e.target.select()} onChange={e=>setStock(item.id,ad?.dayOfWeek,e.target.value)}/></div>
            </div>);})}
        </div>
        <div style={S.saveBar}>
          <button onClick={()=>setShowActions(true)} style={{background:"none",border:"1px solid #e2e8f0",borderRadius:8,padding:"10px 12px",cursor:"pointer",fontSize:18,color:"#64748b",lineHeight:1}}>⋯</button>
          <div style={{flex:1,fontSize:12,color:"#94a3b8",textAlign:"center"}}>{ec} / {visibleItems.length} items</div>
          <button style={S.saveBtn} onClick={saveData} disabled={saving}>{saving?"Saving...":"Save"}</button>
        </div>
        {showActions&&<><div style={S.overlay} onClick={()=>setShowActions(false)}/>
          <div style={S.actionMenu}>
            <div style={{fontWeight:700,fontSize:16,color:"#1e293b",marginBottom:14}}>Actions — {DAYS[ad?.dayOfWeek]} {month+1}/{ad?.date}</div>
            <div style={{display:"flex",flexDirection:"column",gap:8}}>
              <button style={S.actionBtn} onClick={copyPrev}>📋 Copy previous day's data<div style={{fontSize:12,color:"#94a3b8",fontWeight:400,marginTop:2}}>Copies INV & Stock from the prior day</div></button>
              <button style={S.actionBtn} onClick={fillPars}>📦 Fill stock from par levels<div style={{fontSize:12,color:"#94a3b8",fontWeight:400,marginTop:2}}>Sets INV to 0, Stock to par level</div></button>
              <button style={{...S.actionBtn,color:"#dc2626"}} onClick={clearDay}>🗑 Clear this day's data<div style={{fontSize:12,color:"#94a3b8",fontWeight:400,marginTop:2}}>Removes all entries for {DAYS[ad?.dayOfWeek]}</div></button>
              <button style={{...S.actionBtn,background:"#f8fafc",marginTop:4}} onClick={()=>setShowActions(false)}>Cancel</button>
            </div>
          </div></>}
        {toast&&<div style={S.toast}>{toast}</div>}
      </div>);
  }
  return null;
}

  const root=ReactDOM.createRoot(document.getElementById('root'));
  root.render(React.createElement(App));
