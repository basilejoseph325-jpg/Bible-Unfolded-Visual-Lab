/* TEST-only optional educational reading. No gameplay or persistence authority. */
(()=>{'use strict';
if(window.BUStoryDidYouKnowPilot)return;
const NOTES=Object.freeze({
 'g10-d03':Object.freeze({text:'Esau’s name means ‘Hairy.’ It goes back to the day he was born: he was already covered in hair.',sources:[['Genesis 25:25 and footnote','https://www.jw.org/en/library/bible/study-bible/books/genesis/25/']]}),
 'g10-d04':Object.freeze({text:'Ever wonder why the Bible also calls Esau ‘Edom’? The name means ‘Red.’ It goes back to that very meal, when Esau asked Jacob for some of the red stew.',sources:[['Genesis 25:30 and footnote','https://www.jw.org/en/library/bible/study-bible/books/genesis/25/']]}),
 'g10-d05':Object.freeze({text:'The story starts with a famine, but look what happened after Isaac stayed in Gerar. Jehovah blessed him, and that year Isaac harvested 100 times what he’d planted.',sources:[['Genesis 26:1–6, 12','https://www.jw.org/en/library/bible/study-bible/books/genesis/26/']]}),
 'g10-d06':Object.freeze({text:'Even the earlier wells tell part of the story. Isaac named them Esek, meaning ‘Contention,’ and Sitnah, meaning ‘Accusation.’ After all that arguing, you can see why finding a well no one fought over meant so much.',sources:[['Genesis 26:19–22 and footnotes','https://www.jw.org/en/library/bible/study-bible/books/genesis/26/']]}),
 'g10-d07':Object.freeze({text:'Isaac gave the well a name that remembered more than the water. He called it Shibah, recalling the oath he and his visitors had just sworn.',sources:[['Genesis 26:30–33','https://www.jw.org/en/library/bible/study-bible/books/genesis/26/'],['Insight on the Scriptures — Shibah','https://www.jw.org/en/library/books/Insight-on-the-Scriptures/Shibah/']]})
});
for(const note of Object.values(NOTES)){for(const source of note.sources)Object.freeze(source);Object.freeze(note.sources);}
function enhance(layer){
 if(!layer?.isConnected||layer.id!=='bu3863-dialog-layer'||layer.closest('#bu3857-screen')?.hidden!==false||layer.querySelector('.bu-story-dyk'))return;
 // Use the actual current native result, never a hint, unsolved preview or another mode.
 if(typeof bu3857State==='undefined'||typeof bu3857Current!=='function'||typeof BU_HQ_WORDS==='undefined')return;
 const state=bu3857State;if(state?.book!=='genesis_ep10')return;
 const discovery=bu3857Current(),id=discovery?.id,note=Object.prototype.hasOwnProperty.call(NOTES,id)?NOTES[id]:null;
 if(!note||!state.solved?.[id]||document.getElementById('bu3857-content')?.dataset.discoveryId!==id)return;
 const body=layer.querySelector('.bu3863-dialog-body'),title=layer.querySelector('#bu3863-dialog-title')?.textContent;
 const answer=BU_HQ_WORDS[id]?.answer;
 if(!body||!answer||(title!=='Discovery complete'&&title!=='Answer: '+answer))return;
 const expected=(state.revealed?.[id]?bu3857SolutionText(discovery)+' ':'')+discovery.explanation;
 if(body.textContent!==expected)return; // A delayed/stale result must not get another scene's note.
 const block=document.createElement('span');block.className='bu-story-dyk';block.dataset.discoveryId=id;block.setAttribute('role','note');
 const heading=document.createElement('strong');heading.className='bu-story-dyk-heading';heading.textContent='Did you know?';block.append(heading);
 const text=document.createElement('span');text.textContent=note.text;block.append(text);
 for(const[label,url]of note.sources){const link=document.createElement('a');link.href=url;link.target='_blank';link.rel='noopener noreferrer';link.textContent=label;block.append(link);}
 body.append(block);
}
function inspect(node){if(node.nodeType!==1)return;if(node.id==='bu3863-dialog-layer')enhance(node);node.querySelectorAll?.('#bu3863-dialog-layer').forEach(enhance);}
function boot(){
 const style=document.createElement('style');style.id='bu-story-dyk-style';
 style.textContent='.bu3863-dialog-body .bu-story-dyk{display:block;margin-block-start:.85em;white-space:normal}.bu-story-dyk-heading{display:block;margin-block-end:.3em}.bu3863-dialog-body .bu-story-dyk a{display:block;margin-block-start:.35em;color:inherit;text-decoration:underline;overflow-wrap:anywhere}.bu-story-dyk a:focus-visible{outline:2px solid currentColor;outline-offset:2px}';
 document.head.append(style);
 const observer=new MutationObserver(records=>{for(const record of records)for(const node of record.addedNodes)inspect(node)});
 observer.observe(document.body,{childList:true,subtree:true});inspect(document.body);
}
window.BUStoryDidYouKnowPilot=Object.freeze({version:'1.0.0',notes:NOTES});
if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();
