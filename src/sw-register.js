if('serviceWorker' in navigator){window.addEventListener('load',()=>{navigator.serviceWorker.register('./sw.js').then(reg=>console.log('SW:',reg.scope)).catch(err=>console.log('SW err:',err));});}
