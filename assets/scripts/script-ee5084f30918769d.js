document.addEventListener('DOMContentLoaded',()=>{
  window.lucide?.createIcons();
  const page=document.body.dataset.page;
  document.querySelectorAll('.au-header [data-review-page]').forEach(a=>{
    if(a.dataset.reviewPage===page)a.setAttribute('aria-current','page');
  });
  const form=document.querySelector('.au-letter-form');
  if(!form)return;
  form.addEventListener('submit',event=>{
    event.preventDefault();
    const status=form.querySelector('.au-form-status');
    status.hidden=false;
    status.textContent='Это макет: сообщение не отправлено.';
  });
  form.querySelector('button[type=submit]').disabled=false;
});
