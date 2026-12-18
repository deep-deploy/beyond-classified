// Optional Premiere Pro ExtendScript helper. Run in a new blank project.
(function(){
 var dir=File($.fileName).parent,xml=File(dir.fsName+'/Episode01.xml');
 xml.encoding='UTF-8';
 if(!xml.open('r'))throw Error('Extract the entire ZIP first.');
 var txt=xml.read(); xml.close();
 var uri=dir.absoluteURI;
 if(uri.indexOf('file:')!==0)uri='file://localhost'+uri;
 var dst=File(dir.fsName+'/Episode01-local.xml');
 if(dst.exists)throw Error('Episode01-local.xml exists. Import that file or move it first.');
 dst.encoding='UTF-8';
 if(!dst.open('w'))throw Error('Choose a writable folder.');
 dst.write(txt.split('file://localhost/BeyondClassified/').join(uri.replace(/&/g,'&amp;')+'/')); dst.close();
 app.project.importFiles([dst.fsName],false,app.project.rootItem,false);
})();