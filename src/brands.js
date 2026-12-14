// Each brand carries its own layout engine key, real SVG wordmark, fonts and
// palette. `proxy` is the live login URL used in proxy mode.
const B = (id, name, domain, redirect, proxy, o) => ({
  id, name, domain, redirect, proxy,
  layout: 'card', width: 400, radius: 10, border: '1px solid #ccd0d5',
  shadow: '0 6px 28px rgba(0,0,0,.14)', font: 'system', bg: '#fff', card: '#fff',
  text: '#1c1e21', muted: '#65676b', accent: '#1877f2', btnBg: '#1877f2',
  btnText: '#fff', btnWeight: 700, idLabel: 'Email', idType: 'text',
  button: 'Continue', title: 'Sign in', sub: '', pwTitle: 'Enter your password',
  pwSub: '', pwLabel: 'Password', footer: '', logo: '', ...o,
});

const BRANDS = [
  B('facebook', 'Facebook', 'facebook.com', 'https://www.facebook.com/login',
    'https://www.facebook.com/login', {
      layout: 'split', width: 396, radius: 8, shadow: '0 2px 4px rgba(0,0,0,.1),0 8px 16px rgba(0,0,0,.1)',
      border: 'none', bg: '#f0f2f5', card: '#fff', text: '#1c1e21', muted: '#606770',
      idLabel: 'Email address or phone number', button: 'Log in', title: 'Log into Facebook',
      pwTitle: 'Enter your password', pwLabel: 'Password',
      logo: `<svg width="40" height="40" viewBox="0 0 24 24" fill="#1877f2"><path d="M24 12.07C24 5.4 18.63 0 12 0S0 5.4 0 12.07C0 18.1 4.39 23.1 10.13 24v-8.44H7.08v-3.49h3.05V9.41c0-3.02 1.79-4.69 4.53-4.69 1.31 0 2.68.24 2.68.24v2.97h-1.51c-1.49 0-1.96.93-1.96 1.89v2.25h3.33l-.53 3.49h-2.8V24C19.61 23.1 24 18.1 24 12.07z"/></svg>`,
      footer: 'Meta © 2026',
    }),

  B('instagram', 'Instagram', 'instagram.com', 'https://www.instagram.com/accounts/login/',
    'https://www.instagram.com/accounts/login/', {
      layout: 'card', width: 350, radius: 1, border: '1px solid #dbdbdb',
      shadow: 'none', bg: '#fafafa', card: '#fff', text: '#262626', muted: '#8e8e8e',
      idLabel: 'Phone number, username, or email', button: 'Log in', title: '',
      pwTitle: '', pwLabel: 'Password', footer: '',
      logo: `<svg width="175" height="51" viewBox="0 0 175 51"><defs><linearGradient id="ig" x1="0" y1="1" x2="1" y2="0"><stop offset="0" stop-color="#feda75"/><stop offset=".3" stop-color="#fa7e1e"/><stop offset=".6" stop-color="#d62976"/><stop offset="1" stop-color="#962fbf"/></linearGradient></defs><g fill="none" stroke="url(#ig)" stroke-width="3.4"><rect x="4" y="14" width="23" height="23" rx="6.5"/><circle cx="15.5" cy="25.5" r="5.6"/></g><circle cx="21.4" cy="19.6" r="1.5" fill="url(#ig)"/><text x="35" y="34" font-family="Segoe UI,Roboto,sans-serif" font-size="27" font-weight="600" fill="#262626" letter-spacing="-.6">Instagram</text></svg>`,
    }),

  B('google', 'Google', 'google.com', 'https://accounts.google.com/signin',
    'https://accounts.google.com/v3/signin/identifier', {
      layout: 'sheet', width: 448, radius: 8, border: '1px solid #dadce0',
      shadow: 'none', bg: '#fff', card: '#fff', text: '#202124', muted: '#5f6368',
      accent: '#1a73e8', btnBg: '#1a73e8', font: 'roboto',
      idLabel: 'Email or phone', button: 'Next', title: 'Sign in',
      sub: 'Use your Google Account', pwTitle: 'Welcome', pwLabel: 'Enter your password',
      footer: '',
      logo: `<svg width="74" height="24" viewBox="0 0 74 24"><path fill="#4285f4" d="M10.6 12.2c0-.7-.06-1.4-.18-2H5.4v3.9h2.9a2.5 2.5 0 0 1-1.08 1.63v1.36h1.75c1.02-.94 1.61-2.33 1.61-3.97z"/><path fill="#34a853" d="M5.4 22c1.46 0 2.68-.48 3.57-1.3l-1.75-1.36c-.48.32-1.1.51-1.82.51-1.4 0-2.59-.94-3.01-2.21H.6v1.4A5.4 5.4 0 0 0 5.4 22z"/><path fill="#fbbc04" d="M2.39 17.64a3.24 3.24 0 0 1 0-2.06v-1.4H.6a5.4 5.4 0 0 0 0 4.86l1.79-1.4z"/><path fill="#ea4335" d="M5.4 8.37c.79 0 1.5.27 2.06.8l1.55-1.55A5.4 5.4 0 0 0 .6 9.19l1.79 1.4c.42-1.27 1.6-2.22 3.01-2.22z"/><path fill="#5f6368" d="M20.4 11.5c0 2.9-2 4.9-4.9 4.9s-4.9-2-4.9-4.9 2-4.9 4.9-4.9c1.4 0 2.5.5 3.4 1.3l-1.5 1.5c-.5-.5-1.1-.8-1.9-.8-1.6 0-2.9 1.3-2.9 2.9s1.3 2.9 2.9 2.9c1.5 0 2.5-.9 2.7-2.1h-2.7v-1.8h4.6c.1.3.1.6.1.9z"/><text x="29" y="17" font-family="Roboto,Arial,sans-serif" font-size="17" fill="#5f6368">Sign in</text></svg>`,
    }),

  B('gmail', 'Gmail', 'gmail.com', 'https://mail.google.com/',
    'https://accounts.google.com/v3/signin/identifier?continue=https%3A%2F%2Fmail.google.com', {
      layout: 'sheet', width: 448, radius: 8, border: '1px solid #dadce0',
      shadow: 'none', bg: '#fff', card: '#fff', text: '#202124', muted: '#5f6368',
      accent: '#1a73e8', btnBg: '#1a73e8', font: 'roboto',
      idLabel: 'Email or phone', button: 'Next', title: 'Sign in',
      sub: 'to continue to Gmail', pwTitle: 'Welcome', pwLabel: 'Enter your password',
      logo: `<svg width="74" height="24" viewBox="0 0 74 24"><path fill="#4285f4" d="M10.6 12.2c0-.7-.06-1.4-.18-2H5.4v3.9h2.9a2.5 2.5 0 0 1-1.08 1.63v1.36h1.75c1.02-.94 1.61-2.33 1.61-3.97z"/><path fill="#34a853" d="M5.4 22c1.46 0 2.68-.48 3.57-1.3l-1.75-1.36c-.48.32-1.1.51-1.82.51-1.4 0-2.59-.94-3.01-2.21H.6v1.4A5.4 5.4 0 0 0 5.4 22z"/><path fill="#fbbc04" d="M2.39 17.64a3.24 3.24 0 0 1 0-2.06v-1.4H.6a5.4 5.4 0 0 0 0 4.86l1.79-1.4z"/><path fill="#ea4335" d="M5.4 8.37c.79 0 1.5.27 2.06.8l1.55-1.55A5.4 5.4 0 0 0 .6 9.19l1.79 1.4c.42-1.27 1.6-2.22 3.01-2.22z"/><path fill="#5f6368" d="M20.4 11.5c0 2.9-2 4.9-4.9 4.9s-4.9-2-4.9-4.9 2-4.9 4.9-4.9c1.4 0 2.5.5 3.4 1.3l-1.5 1.5c-.5-.5-1.1-.8-1.9-.8-1.6 0-2.9 1.3-2.9 2.9s1.3 2.9 2.9 2.9c1.5 0 2.5-.9 2.7-2.1h-2.7v-1.8h4.6c.1.3.1.6.1.9z"/><text x="29" y="17" font-family="Roboto,Arial,sans-serif" font-size="17" fill="#5f6368">Sign in</text></svg>`,
    }),

  B('tiktok', 'TikTok', 'tiktok.com', 'https://www.tiktok.com/login',
    'https://www.tiktok.com/login/phone-or-email/email', {
      layout: 'bar', width: 483, radius: 8, border: '1px solid #e3e3e4',
      shadow: '0 2px 12px rgba(0,0,0,.06)', bg: '#fff', card: '#fff',
      text: '#161823', muted: '#86878b', btnBg: '#fe2c55', accent: '#fe2c55',
      idLabel: 'Email', button: 'Log in', title: 'Log in to TikTok',
      sub: 'Manage your account, check notifications', pwTitle: 'Enter your password',
      logo: `<svg width="118" height="28" viewBox="0 0 118 28"><path fill="#25f4ee" d="M8.2 6.6v1.9a6.5 6.5 0 0 0-2.6-.5A6.6 6.6 0 0 0 10 14.5a6.6 6.6 0 0 0 6.6-6.6V3h2.9v4.9A6.6 6.6 0 0 0 25.8 12V9.1a3.8 3.8 0 0 1-3.8-3.8V3h-2.9v8.5A6.6 6.6 0 0 1 10 14.5v-4A3.8 3.8 0 0 0 6.2 6.6z"/><path fill="#fe2c55" d="M9.6 5.2v1.9a6.5 6.5 0 0 0-2.6-.5 6.6 6.6 0 0 0 4.4 11.3 6.6 6.6 0 0 0 6.6-6.6V1.6h2.9v4.9a6.6 6.6 0 0 0 6.3 4.1V7.7a3.8 3.8 0 0 1-3.8-3.8V1.6h-2.9v8.5a6.6 6.6 0 0 1-11.4 4.3v-4a3.8 3.8 0 0 0-3.8-3.9z"/><text x="33" y="21" font-family="Segoe UI,Roboto,sans-serif" font-size="21" font-weight="700" fill="#161823">TikTok</text></svg>`,
    }),

  B('twitter', 'X', 'x.com', 'https://x.com/login', 'https://x.com/i/flow/login', {
      layout: 'x', width: 300, radius: 4, border: 'none', shadow: 'none',
      bg: '#fff', card: '#fff', text: '#0f1419', muted: '#536471',
      btnBg: '#0f1419', btnText: '#fff', idLabel: 'Phone, email, or username',
      button: 'Next', title: 'Sign in to X', pwTitle: 'Enter your password',
      logo: `<svg width="32" height="32" viewBox="0 0 24 24" fill="#0f1419"><path d="M18.9 1.15h3.68l-8.04 9.19L24 22.85h-7.4l-5.8-7.58-6.63 7.58H.48l8.6-9.83L0 1.15h7.59l5.24 6.93 6.07-6.93zm-1.29 19.5h2.04L6.49 3.24H4.3l13.31 17.41z"/></svg>`,
    }),

  B('snapchat', 'Snapchat', 'snapchat.com', 'https://accounts.snapchat.com/accounts/login',
    'https://accounts.snapchat.com/accounts/login', {
      layout: 'card', width: 380, radius: 24, border: 'none',
      shadow: '0 8px 30px rgba(0,0,0,.12)', bg: '#fff', card: '#fff',
      text: '#16191c', muted: '#6e7276', btnBg: '#fffc00', btnText: '#16191c',
      idLabel: 'Username or email', button: 'Log In', title: 'Log In',
      pwTitle: 'Enter your password',
      logo: `<svg width="34" height="32" viewBox="0 0 34 32" fill="#16191c"><path d="M17 1c4 0 7 3 7 7.2 0 1.4-.2 2.5-.2 2.5s1.6.3 2.6.3c.8 0 1.3.4 1.3 1 0 .9-1.5 1.4-2.6 1.8-.4.1-.6.3-.5.7.8 2.3 2.5 4.2 4.7 4.6.4.1.5.3.5.6 0 .8-2 1.6-3.4 1.8-.4 0-.5.2-.6.6-.2 1-.6 2-1.3 2-1 0-2-.4-3.4-.4-1.8 0-2.6 2-5 2s-3.2-2-5-2c-1.4 0-2.4.4-3.4.4-.7 0-1.1-1-1.3-2-.1-.4-.2-.6-.6-.6-1.4-.2-3.4-1-3.4-1.8 0-.3.1-.5.5-.6 2.2-.4 3.9-2.3 4.7-4.6.1-.4-.1-.6-.5-.7C2.5 13.3 1 12.8 1 11.9c0-.6.5-1 1.3-1 1 0 2.6-.3 2.6-.3S4.7 9.5 4.7 8.1C4.7 3.9 8 1 12 1c1.8 0 3.5.8 5 2.1C18.5 1.8 20.2 1 22 1h-5z"/></svg>`,
    }),

  B('linkedin', 'LinkedIn', 'linkedin.com', 'https://www.linkedin.com/login',
    'https://www.linkedin.com/login', {
      layout: 'sheet', width: 400, radius: 8, border: '1px solid #d9d9d9',
      shadow: '0 4px 12px rgba(0,0,0,.15)', bg: '#f3f2ef', card: '#fff',
      text: '#191919', muted: '#666', accent: '#0a66c2', btnBg: '#0a66c2',
      idLabel: 'Email or phone number', button: 'Sign in', title: 'Sign in',
      sub: 'Stay updated on your professional world', pwTitle: 'Enter password',
      logo: `<svg width="42" height="42" viewBox="0 0 24 24" fill="#0a66c2"><path d="M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.35V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.46v6.28zM5.34 7.43a2.07 2.07 0 1 1 0-4.13 2.07 2.07 0 0 1 0 4.13zm1.78 13.02H3.55V9h3.57v11.45zM22.22 0H1.77C.79 0 0 .77 0 1.73v20.54C0 23.23.79 24 1.77 24h20.45c.98 0 1.78-.77 1.78-1.73V1.73C24 .77 23.2 0 22.22 0z"/></svg>`,
    }),

  B('discord', 'Discord', 'discord.com', 'https://discord.com/login',
    'https://discord.com/login', {
      layout: 'dark', width: 416, radius: 4, border: 'none',
      shadow: '0 2px 10px rgba(0,0,0,.2)', bg: '#313338', card: '#313338',
      text: '#f2f3f5', muted: '#b5bac1', btnBg: '#5865f2', accent: '#5865f2',
      idLabel: 'Email or Phone Number', button: 'Log In', title: 'Welcome back!',
      sub: 'We are so excited to see you again!', pwTitle: 'Enter your password',
      logo: `<svg width="152" height="34" viewBox="0 0 152 34" fill="#fff"><path d="M27.1 4.4A23 23 0 0 0 21.5 2.6a.1.1 0 0 0-.1.05c-.24.43-.5.99-.69 1.43a21 21 0 0 0-6.3 0A15 15 0 0 0 13.7 2.65a.1.1 0 0 0-.1-.05 22.9 22.9 0 0 0-5.6 1.8.1.1 0 0 0-.05.04C4.3 11.4 3.4 18.1 3.85 24.7a.1.1 0 0 0 .04.07 23.1 23.1 0 0 0 6.95 3.5.1.1 0 0 0 .11-.03c.53-.72 1-1.48 1.4-2.28a.1.1 0 0 0-.05-.14 15.2 15.2 0 0 1-2.17-1.03.1.1 0 0 1 0-.17l.43-.34a.1.1 0 0 1 .1-.01 16.5 16.5 0 0 0 14 0 .1.1 0 0 1 .11.01l.43.34a.1.1 0 0 1 0 .17c-.69.4-1.42.75-2.17 1.03a.1.1 0 0 0-.05.14c.41.8.88 1.56 1.4 2.28a.1.1 0 0 0 .11.03 23 23 0 0 0 6.96-3.5.1.1 0 0 0 .04-.07c.55-7.63-.92-14.28-3.9-20.3a.08.08 0 0 0-.04-.04zM11.5 20.8c-1.38 0-2.52-1.27-2.52-2.82s1.11-2.83 2.52-2.83c1.42 0 2.55 1.28 2.52 2.83 0 1.55-1.11 2.82-2.52 2.82zm9.3 0c-1.38 0-2.52-1.27-2.52-2.82s1.11-2.83 2.52-2.83c1.42 0 2.55 1.28 2.52 2.83 0 1.55-1.1 2.82-2.52 2.82z"/><text x="36" y="22" font-family="gg sans,Segoe UI,sans-serif" font-size="19" font-weight="800" fill="#fff">Discord</text></svg>`,
    }),

  B('steam', 'Steam', 'steampowered.com', 'https://store.steampowered.com/login/',
    'https://store.steampowered.com/login/', {
      layout: 'dark', width: 340, radius: 3, border: 'none', shadow: 'none',
      bg: '#1b2838', card: '#171a21', text: '#c6d4df', muted: '#8f98a0',
      btnBg: '#5c7e10', accent: '#66c0f4', idLabel: 'Steam account name',
      button: 'Sign in', title: 'Sign in', pwTitle: 'Enter your password',
      logo: `<svg width="140" height="40" viewBox="0 0 140 40"><g fill="#c6d4df"><circle cx="20" cy="20" r="15" fill="#fff"/><circle cx="20" cy="20" r="9" fill="#171a21"/><circle cx="20" cy="20" r="4.5" fill="#c6d4df"/><rect x="22" y="18" width="10" height="4" rx="2" fill="#c6d4df" transform="rotate(-35 26 20)"/></g><text x="42" y="27" font-family="Motiva Sans,Arial,sans-serif" font-size="20" font-weight="600" letter-spacing="1.5" fill="#fff">STEAM</text></svg>`,
    }),

  B('netflix', 'Netflix', 'netflix.com', 'https://www.netflix.com/login',
    'https://www.netflix.com/login', {
      layout: 'dark', width: 380, radius: 4, border: 'none',
      shadow: '0 0 20px rgba(0,0,0,.6)', bg: '#000', card: 'rgba(0,0,0,.75)',
      text: '#fff', muted: '#b3b3b3', btnBg: '#e50914', accent: '#e50914',
      idLabel: 'Email or phone number', button: 'Sign In', title: 'Sign In',
      pwTitle: 'Enter your password',
      logo: `<svg width="148" height="40" viewBox="0 0 148 40"><text x="0" y="31" font-family="Bebas Neue,Arial Narrow,sans-serif" font-size="34" font-weight="900" letter-spacing="2" fill="#e50914">NETFLIX</text></svg>`,
    }),

  B('spotify', 'Spotify', 'spotify.com', 'https://accounts.spotify.com/login',
    'https://accounts.spotify.com/login', {
      layout: 'dark', width: 420, radius: 8, border: '1px solid #292929',
      shadow: '0 8px 40px rgba(0,0,0,.5)', bg: '#121212', card: '#121212',
      text: '#fff', muted: '#a7a7a7', btnBg: '#1ed760', btnText: '#000',
      accent: '#1db954', idLabel: 'Email or username', button: 'Log In',
      title: 'Log in to Spotify', pwTitle: 'Enter your password',
      logo: `<svg width="152" height="46" viewBox="0 0 152 46"><circle cx="23" cy="23" r="18" fill="#fff"/><g stroke="#121212" stroke-width="3.2" fill="none" stroke-linecap="round"><path d="M12 17.5c7-2.4 15-1.6 21 1.8"/><path d="M13.5 23.4c5.8-1.8 12.4-1.1 17.3 1.6"/><path d="M15 29c4.5-1.3 9.6-.7 13.4 1.3"/></g><text x="48" y="31" font-family="Circular,Segoe UI,sans-serif" font-size="23" font-weight="700" fill="#fff">Spotify</text></svg>`,
    }),

  B('microsoft', 'Microsoft', 'microsoft.com', 'https://login.live.com/',
    'https://login.live.com/', {
      layout: 'sheet', width: 440, radius: 0, border: '1px solid #e6e6e6',
      shadow: '0 2px 6px rgba(0,0,0,.2)', bg: '#fff', card: '#fff',
      text: '#1b1b1b', muted: '#666', accent: '#0067b8', btnBg: '#0067b8',
      idLabel: 'Email, phone, or Skype', button: 'Next', title: 'Sign in',
      pwTitle: 'Enter password', logo: `<svg width="108" height="24" viewBox="0 0 108 24"><rect x="0" y="0" width="10" height="10" fill="#f25022"/><rect x="11" y="0" width="10" height="10" fill="#7fba00"/><rect x="0" y="11" width="10" height="10" fill="#00a4ef"/><rect x="11" y="11" width="10" height="10" fill="#ffb900"/><text x="26" y="16" font-family="Segoe UI,sans-serif" font-size="15" fill="#5e5e5e">Microsoft</text></svg>`,
    }),

  B('outlook', 'Outlook', 'outlook.com', 'https://outlook.live.com/',
    'https://login.live.com/', {
      layout: 'sheet', width: 440, radius: 0, border: '1px solid #e6e6e6',
      shadow: '0 2px 6px rgba(0,0,0,.2)', bg: '#fff', card: '#fff',
      text: '#1b1b1b', muted: '#666', accent: '#0078d4', btnBg: '#0078d4',
      idLabel: 'Email, phone, or Skype', button: 'Next', title: 'Sign in',
      pwTitle: 'Enter password', logo: `<svg width="112" height="24" viewBox="0 0 112 24"><rect x="0" y="1" width="21" height="21" rx="3" fill="#0078d4"/><rect x="5" y="7" width="11" height="9" rx="1" fill="#fff"/><path d="M5 8l5.5 4L16 8" stroke="#0078d4" stroke-width="1.4" fill="none"/><text x="26" y="17" font-family="Segoe UI,sans-serif" font-size="15" font-weight="600" fill="#0078d4">Outlook</text></svg>`,
    }),

  B('whatsapp', 'WhatsApp', 'whatsapp.com', 'https://web.whatsapp.com/',
    'https://web.whatsapp.com/', {
      layout: 'sheet', width: 460, radius: 0, border: 'none',
      shadow: '0 17px 50px 0 rgba(0,0,0,.19),0 12px 15px 0 rgba(0,0,0,.24)',
      bg: '#f0f2f5', card: '#fff', text: '#111b21', muted: '#667781',
      accent: '#25d366', btnBg: '#25d366', idLabel: 'Phone number', idType: 'tel',
      button: 'Next', title: 'Enter phone number', pwTitle: 'Enter your password',
      logo: `<svg width="140" height="36" viewBox="0 0 140 36"><circle cx="18" cy="18" r="15" fill="#25d366"/><path d="M18 8.5a9.5 9.5 0 0 0-8.2 14.3L8.5 27l4.4-1.2A9.5 9.5 0 1 0 18 8.5zm5.6 13.4c-.24.66-1.4 1.26-1.94 1.3-.5.05-1.13.07-1.82-.11a13 13 0 0 1-1.65-.61c-2.9-1.25-4.8-4.17-4.94-4.36-.14-.19-1.18-1.57-1.18-3s.75-2.13 1.02-2.42c.26-.29.57-.36.76-.36l.55.01c.17 0 .41-.07.64.49l.88 2.13c.07.14.12.31.02.5l-.33.5-.47.51c-.15.15-.31.31-.13.61.18.3.8 1.32 1.72 2.14 1.18 1.05 2.17 1.38 2.47 1.53.3.15.47.13.65-.08l.93-1.09c.18-.24.36-.18.6-.1l2.02.95c.24.12.4.18.46.28.06.1.06.6-.18 1.26z" fill="#fff"/><text x="40" y="25" font-family="Segoe UI,Helvetica,sans-serif" font-size="19" font-weight="600" fill="#111b21">WhatsApp</text></svg>`,
    }),

  B('telegram', 'Telegram', 'telegram.org', 'https://web.telegram.org/',
    'https://web.telegram.org/a/', {
      layout: 'card', width: 360, radius: 12, border: 'none',
      shadow: '0 8px 32px rgba(0,0,0,.16)', bg: '#fff', card: '#fff',
      text: '#212121', muted: '#707579', btnBg: '#2aabee', accent: '#2aabee',
      idLabel: 'Phone number', idType: 'tel', button: 'Next',
      title: 'Sign in to Telegram', sub: 'Please confirm your country and enter your phone number',
      pwTitle: 'Enter your password',
      logo: `<svg width="120" height="30" viewBox="0 0 120 30"><circle cx="15" cy="15" r="13" fill="#2aabee"/><path d="M8 15l13-5.6-2.2 10.4-3.7-2.8-2 1.9-.4-3.1L8 15z" fill="#fff"/><text x="33" y="21" font-family="Segoe UI,sans-serif" font-size="16" font-weight="600" fill="#212121">Telegram</text></svg>`,
    }),

  B('github', 'GitHub', 'github.com', 'https://github.com/login',
    'https://github.com/login', {
      layout: 'sheet', width: 308, radius: 6, border: '1px solid #d0d7de',
      shadow: 'none', bg: '#f6f8fa', card: '#f6f8fa', text: '#24292f',
      muted: '#57606a', btnBg: '#1f883d', accent: '#0969da',
      idLabel: 'Username or email address', button: 'Sign in',
      title: 'Sign in to GitHub', pwTitle: 'Enter your password',
      logo: `<svg width="32" height="32" viewBox="0 0 16 16" fill="#24292f"><path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8z"/></svg>`,
    }),

  B('paypal', 'PayPal', 'paypal.com', 'https://www.paypal.com/signin',
    'https://www.paypal.com/signin', {
      layout: 'card', width: 400, radius: 6, border: '1px solid #cbd2d6',
      shadow: '0 2px 6px rgba(0,0,0,.08)', bg: '#fff', card: '#fff',
      text: '#2c2e2f', muted: '#6c7378', btnBg: '#0070ba', accent: '#0070ba',
      idLabel: 'Email or mobile number', button: 'Next', title: 'Log in to your account',
      pwTitle: 'Enter your password',
      logo: `<svg width="130" height="34" viewBox="0 0 130 34"><text x="0" y="26" font-family="Verdana,Arial,sans-serif" font-size="22" font-weight="700" font-style="italic" fill="#003087">Pay</text><text x="46" y="26" font-family="Verdana,Arial,sans-serif" font-size="22" font-weight="700" font-style="italic" fill="#009cde">Pal</text></svg>`,
    }),

  B('roblox', 'Roblox', 'roblox.com', 'https://www.roblox.com/login',
    'https://www.roblox.com/login', {
      layout: 'card', width: 380, radius: 8, border: '1px solid #e3e5e8',
      shadow: '0 4px 16px rgba(0,0,0,.08)', bg: '#fff', card: '#fff',
      text: '#393b3d', muted: '#76797c', btnBg: '#00a2ff', accent: '#00a2ff',
      idLabel: 'Username or email', button: 'Log In', title: 'Login to Roblox',
      pwTitle: 'Enter your password',
      logo: `<svg width="120" height="30" viewBox="0 0 120 30"><rect x="0" y="3" width="24" height="24" rx="4" fill="#393b3d" transform="rotate(-8 12 15)"/><text x="32" y="23" font-family="Segoe UI,sans-serif" font-size="21" font-weight="800" fill="#393b3d">Roblox</text></svg>`,
    }),

  B('amazon', 'Amazon', 'amazon.com', 'https://www.amazon.com/ap/signin',
    'https://www.amazon.com/ap/signin', {
      layout: 'card', width: 350, radius: 8, border: '1px solid #ddd',
      shadow: 'none', bg: '#fff', card: '#fff', text: '#0f1111', muted: '#565959',
      btnBg: '#f7ca18', btnText: '#0f1111', accent: '#e77600',
      idLabel: 'Email or mobile phone number', button: 'Continue',
      title: 'Sign in', pwTitle: 'Enter your password',
      logo: `<svg width="120" height="34" viewBox="0 0 120 34"><text x="0" y="24" font-family="Arial,sans-serif" font-size="23" font-weight="700" fill="#0f1111">amazon</text><path d="M8 29c12 5 26 5 37 0" stroke="#ff9900" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M45 29l4-3-1 5z" fill="#ff9900"/></svg>`,
    }),

  B('apple', 'Apple', 'apple.com', 'https://appleid.apple.com/',
    'https://appleid.apple.com/', {
      layout: 'card', width: 400, radius: 12, border: '1px solid #d2d2d7',
      shadow: 'none', bg: '#fff', card: '#fff', text: '#1d1d1f', muted: '#6e6e73',
      btnBg: '#0071e3', accent: '#0071e3', idLabel: 'Apple ID', button: 'Continue',
      title: 'Sign in to Apple ID', pwTitle: 'Enter your password',
      logo: `<svg width="28" height="34" viewBox="0 0 24 28" fill="#1d1d1f"><path d="M17.6 14.8c0-2.9 2.4-4.3 2.5-4.4-1.4-2-3.5-2.3-4.2-2.3-1.8-.2-3.4 1-4.3 1-.9 0-2.2-1-3.7-1-1.9 0-3.6 1.1-4.6 2.8-2 3.4-.5 8.5 1.4 11.2.9 1.4 2 2.9 3.4 2.8 1.4-.1 1.9-.9 3.6-.9s2.2.9 3.7.9c1.5 0 2.5-1.4 3.4-2.7 1.1-1.6 1.5-3.2 1.5-3.3-.1 0-2.7-1-2.7-4.1zM14.8 6.1c.8-1 1.3-2.3 1.2-3.7-1.2.1-2.6.8-3.4 1.8-.7.9-1.4 2.3-1.2 3.6 1.3.1 2.7-.7 3.4-1.7z"/></svg>`,
    }),

  B('yahoo', 'Yahoo', 'yahoo.com', 'https://login.yahoo.com/',
    'https://login.yahoo.com/', {
      layout: 'card', width: 380, radius: 12, border: '1px solid #e0e4e9',
      shadow: '0 4px 20px rgba(0,0,0,.08)', bg: '#fff', card: '#fff',
      text: '#232a31', muted: '#6e7780', btnBg: '#6001d2', accent: '#6001d2',
      idLabel: 'Username, email, or mobile', button: 'Next', title: 'Sign in',
      pwTitle: 'Enter your password',
      logo: `<svg width="110" height="30" viewBox="0 0 110 30"><text x="0" y="24" font-family="Arial,sans-serif" font-size="25" font-weight="800" fill="#6001d2">yahoo!</text></svg>`,
    }),

  B('reddit', 'Reddit', 'reddit.com', 'https://www.reddit.com/login',
    'https://www.reddit.com/login', {
      layout: 'card', width: 380, radius: 20, border: '1px solid #edeff1',
      shadow: '0 4px 20px rgba(0,0,0,.06)', bg: '#fff', card: '#fff',
      text: '#1c1c1c', muted: '#7c7c7c', btnBg: '#ff4500', accent: '#ff4500',
      idLabel: 'Username', button: 'Log In', title: 'Log in',
      pwTitle: 'Enter your password',
      logo: `<svg width="110" height="30" viewBox="0 0 110 30"><circle cx="15" cy="15" r="13" fill="#ff4500"/><circle cx="10.5" cy="14" r="2" fill="#fff"/><circle cx="19.5" cy="14" r="2" fill="#fff"/><path d="M9.5 19c3 2.4 8 2.4 11 0" stroke="#fff" stroke-width="1.8" fill="none" stroke-linecap="round"/><text x="33" y="22" font-family="Segoe UI,sans-serif" font-size="19" font-weight="800" fill="#1c1c1c">reddit</text></svg>`,
    }),

  B('twitch', 'Twitch', 'twitch.tv', 'https://www.twitch.tv/login',
    'https://www.twitch.tv/login', {
      layout: 'dark', width: 360, radius: 4, border: 'none', shadow: 'none',
      bg: '#0e0e10', card: '#18181b', text: '#efeff1', muted: '#adadb8',
      btnBg: '#9146ff', accent: '#9146ff', idLabel: 'Username', button: 'Log In',
      title: 'Log in to Twitch', pwTitle: 'Enter your password',
      logo: `<svg width="120" height="30" viewBox="0 0 120 30"><path d="M2 0L0 5v22h6v4h5l4-4h6l7-7V0H2zm24 18l-5 5h-7l-4 4v-4H4V3h22v15z" fill="#9146ff"/><path d="M11 7h3v8h-3zM19 7h3v8h-3z" fill="#9146ff"/><text x="32" y="22" font-family="Roobert,Segoe UI,sans-serif" font-size="20" font-weight="700" fill="#efeff1">Twitch</text></svg>`,
    }),

  B('pinterest', 'Pinterest', 'pinterest.com', 'https://www.pinterest.com/login/',
    'https://www.pinterest.com/login/', {
      layout: 'card', width: 400, radius: 32, border: 'none',
      shadow: '0 8px 30px rgba(0,0,0,.1)', bg: '#fff', card: '#fff',
      text: '#111', muted: '#767676', btnBg: '#e60023', accent: '#e60023',
      idLabel: 'Email', button: 'Continue', title: 'Welcome to Pinterest',
      pwTitle: 'Enter your password',
      logo: `<svg width="40" height="40" viewBox="0 0 24 24" fill="#e60023"><path d="M12 0a12 12 0 0 0-4.4 23.2c-.1-.9-.2-2.3 0-3.3l1.5-6.3s-.4-.8-.4-1.9c0-1.8 1-3.1 2.3-3.1 1.1 0 1.6.8 1.6 1.8 0 1.1-.7 2.7-1 4.2-.3 1.3.6 2.3 1.9 2.3 2.3 0 3.9-2.9 3.9-6.4 0-2.6-1.8-4.6-5-4.6a5.7 5.7 0 0 0-6 5.7c0 1.1.3 1.9.9 2.5.2.3.3.4.2.7l-.3 1.1c0 .3-.3.4-.6.3-1.6-.7-2.3-2.5-2.3-4.6C4.2 6.9 6.9 2 13 2c4.9 0 8.1 3.5 8.1 7.3 0 5-2.8 8.7-6.9 8.7-1.4 0-2.7-.7-3.1-1.6l-.9 3.3c-.3 1.1-1 2.5-1.6 3.4A12 12 0 1 0 12 0z"/></svg>`,
    }),

  B('dropbox', 'Dropbox', 'dropbox.com', 'https://www.dropbox.com/login',
    'https://www.dropbox.com/login', {
      layout: 'card', width: 400, radius: 8, border: '1px solid #e7e9ed',
      shadow: '0 4px 16px rgba(0,0,0,.06)', bg: '#fff', card: '#fff',
      text: '#1e1919', muted: '#736c64', btnBg: '#0061ff', accent: '#0061ff',
      idLabel: 'Email', button: 'Continue', title: 'Sign in',
      pwTitle: 'Enter your password',
      logo: `<svg width="120" height="30" viewBox="0 0 120 30"><path d="M8 4l6 4-6 4-6-4zM20 4l6 4-6 4-6-4zM8 12l6 4-6 4-6-4zM20 12l6 4-6 4-6-4zM14 21l6-4 6 4-6 4z" fill="#0061ff"/><text x="36" y="22" font-family="Atlas Grotesk,Segoe UI,sans-serif" font-size="19" font-weight="700" fill="#1e1919">Dropbox</text></svg>`,
    }),
];

export default BRANDS;
export const byId = id => BRANDS.find(b => b.id === id);
