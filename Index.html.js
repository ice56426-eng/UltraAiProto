// Variables used by Scriptable.
// These must be at the very top of the file. Do not edit.
// icon-color: red; icon-glyph: magic;
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, maximum-scale=1.0">
<title>Ultra AI</title>

<!-- PWA Essentials -->
<meta name="theme-color" content="#08080e">
<meta name="apple-mobile-web-app-capable" content="yes">
<meta name="apple-mobile-web-app-status-bar-style" content="black-translucent">
<meta name="apple-mobile-web-app-title" content="Ultra AI">
<link rel="manifest" href="manifest.json">
<link rel="icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%237c6aff'/%3E%3Ctext x='50' y='65' font-size='55' text-anchor='middle' fill='white'%3E%E2%9A%A1%3C/text%3E%3C/svg%3E" type="image/svg+xml">
<link rel="apple-touch-icon" href="data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Crect width='100' height='100' rx='20' fill='%237c6aff'/%3E%3Ctext x='50' y='65' font-size='55' text-anchor='middle' fill='white'%3E%E2%9A%A1%3C/text%3E%3C/svg%3E">

<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css">
<link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/styles/atom-one-dark.min.css">
<script src="https://cdnjs.cloudflare.com/ajax/libs/highlight.js/11.9.0/highlight.min.js"></script>
<script src="https://cdnjs.cloudflare.com/ajax/libs/marked/9.1.6/marked.min.js"></script>
<style>
/* (All your existing styles remain unchanged) */
@import url('https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap');

:root {
  --bg: #08080e;
  --surface: #0f0f18;
  --surface2: #16161f;
  --surface3: #1e1e2e;
  --border: #252535;
  --border2: #30304a;
  --accent: #7c6aff;
  --accent2: #a78bfa;
  --accent3: #c084fc;
  --glow: rgba(124,106,255,0.2);
  --text: #e2e2ee;
  --text2: #8888aa;
  --text3: #4a4a6a;
  --green: #22c55e;
  --red: #ef4444;
  --amber: #f59e0b;
  --cyan: #06b6d4;
}

*{box-sizing:border-box;margin:0;padding:0}

body{
  background:var(--bg);color:var(--text);
  font-family:'Inter',sans-serif;
  height:100dvh;overflow:hidden;
  display:flex;flex-direction:column;
}

/* ... rest of your CSS unchanged ... */
</style>
</head>
<body>
<!-- (All your existing HTML body content remains exactly the same) -->
<!-- Header, Toolbar, Messages, etc. -->

<script>
// Register Service Worker
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js')
      .then(reg => console.log('Ultra AI PWA Service Worker registered', reg))
      .catch(err => console.log('Service Worker registration failed:', err));
  });
}

// Your existing script remains unchanged below
// ── CONFIG ─────────────────────────────────────────────────────────────────
const MODEL = 'claude-sonnet-4-6';
// ... (all your original JavaScript)
</script>
</body>
</html>