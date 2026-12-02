const fs=require('fs'),acorn=require('acorn'),crypto=require('crypto');
const hash=s=>crypto.createHash('sha256').update(s).digest('hex');
let out={};
for(let tag of ['test','live']){
 let source=fs.readFileSync(`/tmp/bu-reconcile/${tag}-core.js`,'utf8');
 let ast=acorn.parse(source,{ecmaVersion:'latest',allowReturnOutsideFunction:true});
 let rows=[],names=[];
 for(let [i,node] of ast.body.entries()){
  let name=node.id?.name||node.declarations?.map(d=>d.id.name||source.slice(d.id.start,d.id.end)).join(',')||node.expression?.left?.name||node.expression?.callee?.name||node.type;
  let text=source.slice(node.start,node.end);
  let normalized=JSON.stringify(node,(k,v)=>['start','end','raw'].includes(k)?undefined:v);
  rows.push({key:name,kind:node.type,hash:hash(normalized),size:text.length,line:source.slice(0,node.start).split('\n').length});
  if(node.type==='VariableDeclaration')for(let d of node.declarations)if(d.id.type==='Identifier')names.push(d.id.name);
 }
 out[tag]={rows,names};
}
fs.writeFileSync('/tmp/bu-reconcile/ast.json',JSON.stringify(out));
console.log(Object.fromEntries(Object.entries(out).map(([k,v])=>[k,{nodes:v.rows.length,names:v.names.length}])));
