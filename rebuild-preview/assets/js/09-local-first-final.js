/* Local-first entry points loaded after the legacy modules. */
(function(){
  'use strict';
  var storage=window.HP_LOCAL_STORAGE;
  window.openSync=function(){
    storage.editEndpoint();
    storage.renderPanel();
    if(typeof window.renderDeletedHistory==='function')window.renderDeletedHistory();
    openDrawer('dr-backup');
  };
  window.save=save=storage.saveLocal;
  window.scheduleSync=storage.saveLocal;
  window.manualSync=window.manualSyncNow=window.createCloudBackup=function(){return storage.cloudBackup(true)};
  ['saveOrder','savePayment'].forEach(function(name){
    var submit=window[name], saving=false;
    window[name]=async function(){
      if(saving)return false;
      saving=true;
      try{return await submit.apply(this,arguments)}
      finally{saving=false}
    };
  });
  window.refreshCloudData=window.loadFromDrive=function(){return Promise.resolve(false)};
})();
