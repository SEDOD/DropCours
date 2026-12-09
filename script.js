(() => {
  const DC = window.DropCours;
  const $ = s => document.querySelector(s);
  const form = $('#login-form'), email = $('#email'), password = $('#password'), error = $('#login-error');

  const goTo = session => { location.href = DC.spaceUrl(session.role); };

  // Session déjà ouverte : proposer de continuer ou de se déconnecter
  const existing = DC.getSession();
  if (existing) {
    const box = $('#resume');
    box.hidden = false;
    box.innerHTML = `<p>Vous êtes connecté en tant que <b></b> (${DC.roleNames[existing.role]}).</p>
      <div><button type="button" class="submit" id="continue">Continuer</button><button type="button" class="ghost" id="signout">Se déconnecter</button></div>`;
    box.querySelector('b').textContent = existing.name;
    $('#continue').addEventListener('click', () => goTo(existing));
    $('#signout').addEventListener('click', () => { DC.logout(); location.reload(); });
  }

  // Comptes de démonstration
  $('#demo-list').innerHTML = DC.accounts.map((a, i) =>
    `<button type="button" class="demo-account" data-i="${i}"><b></b><small></small></button>`).join('');
  document.querySelectorAll('.demo-account').forEach(btn => {
    const a = DC.accounts[btn.dataset.i];
    btn.querySelector('b').textContent = DC.roleNames[a.role];
    btn.querySelector('small').textContent = `${a.name} · ${a.email} · mot de passe : ${a.password}`;
    btn.addEventListener('click', () => { email.value = a.email; password.value = a.password; error.hidden = true; password.focus(); });
  });

  $('#toggle-pw').addEventListener('click', e => {
    const show = password.type === 'password';
    password.type = show ? 'text' : 'password';
    e.currentTarget.textContent = show ? 'Masquer' : 'Afficher';
    e.currentTarget.setAttribute('aria-pressed', String(show));
  });

  form.addEventListener('submit', e => {
    e.preventDefault();
    if (!email.value.trim() || !password.value) {
      error.textContent = 'Saisissez votre adresse e-mail et votre mot de passe.';
      error.hidden = false; (email.value.trim() ? password : email).focus(); return;
    }
    const session = DC.login(email.value, password.value);
    if (!session) {
      error.textContent = 'Adresse e-mail ou mot de passe incorrect. Vérifiez vos informations ou utilisez un compte de démonstration.';
      error.hidden = false; password.select(); return;
    }
    goTo(session);
  });
})();
