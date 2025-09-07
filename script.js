
function handleContact(e){
  e.preventDefault();
  const name = document.getElementById('name').value;
  const email = document.getElementById('email').value;
  const msg = document.getElementById('message').value;
  document.getElementById('msgSent').classList.remove('hidden');
  // Demo: in a real site you'd send this to a backend or use Formspree / Netlify forms.
  console.log('Contact sent:', {name,email,msg});
  setTimeout(()=>{ alert('Demo: message prepared to send (client-only).'); }, 200);
}
