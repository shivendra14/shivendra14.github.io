const invite = /^([a-f0-9]{32})(?:\/([a-f0-9]{8}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{4}-[a-f0-9]{12}))?$/i.exec(location.hash.slice(1));
const copy = document.querySelector('#copy');
const field = document.querySelector('#invite');
const status = document.querySelector('#status');

if (invite) {
  const [, code, session] = invite;
  field.value = location.href + '\n\nInvite code: ' + code.toUpperCase() + (session ? '\nSession ID: ' + session : '');
  copy.hidden = false;
  copy.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(field.value);
      status.textContent = 'Paste the invite in Roundtable under Groups → Join with a code.';
    } catch {
      field.hidden = false;
      field.select();
    }
  });
}
