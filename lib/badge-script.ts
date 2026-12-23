// Standalone HTML behavior mirrors the React badge study without dependencies.
export const BADGE_SCRIPT = `
function badgeReset(root,count){
 root.querySelectorAll('[data-badge-read]').forEach(function(item){
  var type=item.getAttribute('data-badge-read'), badge=item.querySelector('.bd-notification-badge');
  var visible=type==='text'||count>0;badge.hidden=!visible;
  if(type==='number')badge.textContent=count>99?'99+':String(count);
  item.setAttribute('aria-label',item.getAttribute('data-badge-label')+', '+(visible?(type==='number'?'미확인 '+count+'개':'새 소식 있음'):'확인 완료'));
 });
}
document.addEventListener('input',function(e){
 if(!e.target.matches('[data-badge-count]'))return;
 var root=e.target.closest('.brand-ui'),count=Math.min(999,Math.max(0,Number(e.target.value)||0));
 e.target.value=count;badgeReset(root,count);root.querySelector('.bd-badge-feedback').textContent='알림 수를 변경했어요';
});
document.addEventListener('click',function(e){
 var item=e.target.closest('[data-badge-read]'),reset=e.target.closest('[data-badge-reset]');
 if(item){var root=item.closest('.brand-ui');item.querySelector('.bd-notification-badge').hidden=true;item.setAttribute('aria-label',item.getAttribute('data-badge-label')+', 확인 완료');root.querySelector('.bd-badge-feedback').textContent=item.getAttribute('data-badge-label')+' 확인 완료';}
 if(reset){var root=reset.closest('.brand-ui');root.querySelector('[data-badge-count]').value=120;badgeReset(root,120);root.querySelector('.bd-badge-feedback').textContent='미확인 상태로 되돌렸어요';}
});`;
