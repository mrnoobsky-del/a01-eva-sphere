# Eva Chat Fix — v4.13.6 patch record

## 1. Persistent visitor identity

The page has no uCoz user-ID meta tag. Previously, the code fell back to the string `0`, which is not a usable positive visitor key for the chat service. The replacement keeps a real non-zero uCoz ID when present; otherwise it creates and stores a numeric anonymous ID.

```js
const evaUserId=(()=>{
  const candidate=userIdRaw.trim();
  if(/^[1-9]\d*$/.test(candidate))return candidate;
  const storageKey='evaSphereAnonymousUserId';
  const createId=()=>{
    const seed=window.crypto&&window.crypto.getRandomValues
      ?window.crypto.getRandomValues(new Uint32Array(1))[0]
      :Math.floor(Math.random()*4294967295);
    return String(100000000+(seed%900000000));
  };
  try{
    let value=localStorage.getItem(storageKey);
    if(!/^[1-9]\d{8}$/.test(value||'')){
      value=createId();
      localStorage.setItem(storageKey,value);
    }
    return value;
  }catch(_){
    return createId();
  }
})();
```

The Worker URL, payload shape and text/plain request mode were not changed. This avoids introducing a new preflight dependency. A browser-level exchange is still required to verify the remote Worker and CORS policy.

## 2. Light-theme chat surfaces

The older light-theme stylesheet contained a dark-purple override for `body[data-theme="light"] .eva-chat-panel`. The new final stylesheet overrides that block with pearl surfaces, neutral borders and green accents for the context dot and send button. Composer, message bubbles and command center receive the same light palette.

## 3. Eva eye

The light-theme `hue-rotate(220deg)` filter on `.a01-welcome-eye` was disabled so the Welcome eye retains its green iris. The separate `#a01ChatEye` element and its chat-only animation script were removed. The Welcome eye and its animation remain.

## 4. Preserved

- Existing Cloudflare Worker endpoint: `https://offvibe-bot.mrnoobsky.workers.dev/site`
- Existing message payload fields: `userId`, `username`, `message`
- A-01 3D scene and local Three.js assets
- v4.13.0 cup module and its existing asset references
- Desktop dock and mobile bottom-sheet chat behavior
