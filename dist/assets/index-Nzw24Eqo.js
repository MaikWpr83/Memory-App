var e=(e,t)=>()=>(e&&(t=e(e=0)),t),t=(e,t)=>()=>(t||(e((t={exports:{}}).exports,t),e=null),t.exports);(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin===`use-credentials`?t.credentials=`include`:e.crossOrigin===`anonymous`?t.credentials=`omit`:t.credentials=`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var n=e((()=>{}));function r(){return{...d}}function i(e){d={...d,theme:e}}function a(e){d={...d,player:e}}function o(e){d={...d,boardSize:e}}function s(){return!!(d.theme&&d.player&&d.boardSize)}function ee(e){return c.some(t=>t.value===e)}function te(e){return l.some(t=>t.value===e)}function ne(e){return u.some(t=>t.value===e)}var c,l,u,d,f=e((()=>{c=[{value:`code-vibes`,label:`Code vibes theme`},{value:`foods`,label:`Foods theme`},{value:`gaming`,label:`Gaming theme`}],l=[{value:`blue`,label:`Blue`},{value:`orange`,label:`Orange`}],u=[{value:`16`,label:`16 cards`},{value:`24`,label:`24 cards`},{value:`36`,label:`36 cards`}],d={boardSize:null,player:null,theme:null}}));function re(e){p={...e}}function ie(){return p?{...p}:null}function ae(){return p!==null}function oe(){p=null}var p,m=e((()=>{p=null}));function h(e,t){let n=e;return Object.entries(t).forEach(([e,t])=>{n=n.replaceAll(`{{${e}}}`,t)}),n}function g(e,t){let n=t.replace(/[.*+?^${}()|[\]\\]/g,`\\$&`),r=RegExp(`<template\\s+id="${n}"[^>]*>([\\s\\S]*?)<\\/template>`),i=e.match(r);return i?i[1].trim():``}var _=e((()=>{}));function v(e){return e??ce}function se(e){return le[v(e)].cssModifierClass}var ce,le,ue=e((()=>{ce=`code-vibes`,le={"code-vibes":{cssModifierClass:`game-screen--code-vibes`},foods:{cssModifierClass:`game-screen--foods`},gaming:{cssModifierClass:`game-screen--gaming`}}})),y,de=e((()=>{y=`<svg width="10" height="8" viewBox="0 0 10 8" fill="none" xmlns="http://www.w3.org/2000/svg">
<path d="M1.02564 8C0.74359 8 0.502137 7.90208 0.301282 7.70625C0.100427 7.51042 0 7.275 0 7V1C0 0.725 0.100427 0.489583 0.301282 0.29375C0.502137 0.0979167 0.74359 0 1.02564 0H6.66667C6.82906 0 6.98291 0.0354167 7.12821 0.10625C7.27351 0.177083 7.39316 0.275 7.48718 0.4L9.79487 3.4C9.93162 3.575 10 3.775 10 4C10 4.225 9.93162 4.425 9.79487 4.6L7.48718 7.6C7.39316 7.725 7.27351 7.82292 7.12821 7.89375C6.98291 7.96458 6.82906 8 6.66667 8H1.02564Z" fill="#2BB1FF"/>
</svg>
`})),b,fe=e((()=>{b=`<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="16" height="16" rx="4" fill="#097FC5"/>
<path d="M4.625 14C4.31563 14 4.05078 13.8825 3.83047 13.6475C3.61016 13.4125 3.5 13.13 3.5 12.8V11.615C3.5 11.415 3.54219 11.23 3.62656 11.06C3.71094 10.89 3.82344 10.745 3.96406 10.625C4.61094 10.065 5.09609 9.5 5.41953 8.93C5.74297 8.36 5.97031 7.85 6.10156 7.4H5.1875C5.02813 7.4 4.89453 7.3425 4.78672 7.2275C4.67891 7.1125 4.625 6.97 4.625 6.8C4.625 6.63 4.67891 6.4875 4.78672 6.3725C4.89453 6.2575 5.02813 6.2 5.1875 6.2H5.89062C5.75938 5.98 5.65625 5.745 5.58125 5.495C5.50625 5.245 5.46875 4.98 5.46875 4.7C5.46875 3.95 5.71484 3.3125 6.20703 2.7875C6.69922 2.2625 7.29688 2 8 2C8.70312 2 9.30078 2.2625 9.79297 2.7875C10.2852 3.3125 10.5312 3.95 10.5312 4.7C10.5312 4.98 10.4938 5.245 10.4188 5.495C10.3438 5.745 10.2406 5.98 10.1094 6.2H10.8125C10.9719 6.2 11.1055 6.2575 11.2133 6.3725C11.3211 6.4875 11.375 6.63 11.375 6.8C11.375 6.97 11.3211 7.1125 11.2133 7.2275C11.1055 7.3425 10.9719 7.4 10.8125 7.4H9.89844C10.0297 7.85 10.257 8.36 10.5805 8.93C10.9039 9.5 11.3891 10.065 12.0359 10.625C12.1766 10.745 12.2891 10.89 12.3734 11.06C12.4578 11.23 12.5 11.415 12.5 11.615V12.8C12.5 13.13 12.3898 13.4125 12.1695 13.6475C11.9492 13.8825 11.6844 14 11.375 14H4.625ZM4.625 12.8H11.375V11.6C10.5125 10.88 9.88906 10.1375 9.50469 9.3725C9.12031 8.6075 8.8625 7.95 8.73125 7.4H7.26875C7.1375 7.95 6.87969 8.6075 6.49531 9.3725C6.11094 10.1375 5.4875 10.88 4.625 11.6V12.8ZM8 6.2C8.39375 6.2 8.72656 6.055 8.99844 5.765C9.27031 5.475 9.40625 5.12 9.40625 4.7C9.40625 4.28 9.27031 3.925 8.99844 3.635C8.72656 3.345 8.39375 3.2 8 3.2C7.60625 3.2 7.27344 3.345 7.00156 3.635C6.72969 3.925 6.59375 4.28 6.59375 4.7C6.59375 5.12 6.72969 5.475 7.00156 5.765C7.27344 6.055 7.60625 6.2 8 6.2Z" fill="white"/>
</svg>
`})),pe,me=e((()=>{pe=`/projekte/Memory/assets/exitgame1-BZslv4aI.svg`})),x,he=e((()=>{x=`/projekte/Memory/assets/back-to-game-button-Dy28tT7r.svg`})),ge,_e=e((()=>{ge=`/projekte/Memory/assets/exit-game-button-CSFmJePI.svg`})),ve,ye=e((()=>{ve=`/projekte/Memory/assets/exit-game-button-DxiUlG8b.svg`})),be,xe=e((()=>{be=`/projekte/Memory/assets/exit-game-button-hover-CWKYXIiz.svg`})),Se,Ce=e((()=>{Se=`/projekte/Memory/assets/back-to-game-button-BckwOnvC.svg`})),S,we=e((()=>{S=`/projekte/Memory/assets/back-to-game-button-hover-CltZJA0Z.svg`})),C,Te=e((()=>{C=`/projekte/Memory/assets/exit-game-button-overlay-BmTcSkCT.svg`})),w,Ee=e((()=>{w=`data:image/png;base64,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`})),T,De=e((()=>{T=`data:image/png;base64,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`})),E,Oe=e((()=>{E=`data:image/png;base64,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`})),D,ke=e((()=>{D=`/projekte/Memory/assets/exit-game-button-overlay-hover-CHeUaH3n.svg`})),O,Ae=e((()=>{O=`/projekte/Memory/assets/Cards%205-DZnpmrpx.svg`})),k,je=e((()=>{k=`/projekte/Memory/assets/angular-card-CMiTHiGh.svg`})),A,Me=e((()=>{A=`/projekte/Memory/assets/bootstrap-card-Rq83vZTa.svg`})),Ne,Pe=e((()=>{Ne=`/projekte/Memory/assets/css-card-Yna33ZIc.svg`})),Fe,Ie=e((()=>{Fe=`/projekte/Memory/assets/database-card-DZJGMO6r.svg`})),Le,Re=e((()=>{Le=`/projekte/Memory/assets/django-card-zdDnWkPj.svg`})),ze,Be=e((()=>{ze=`/projekte/Memory/assets/firebase-card-BGJGDkPQ.svg`})),Ve,He=e((()=>{Ve=`/projekte/Memory/assets/guthub-card-C0OAhCwn.svg`})),Ue,We=e((()=>{Ue=`/projekte/Memory/assets/html5-card-CuL2MCMe.svg`})),Ge,Ke=e((()=>{Ge=`/projekte/Memory/assets/js-card-vn5hBh96.svg`})),qe,Je=e((()=>{qe=`/projekte/Memory/assets/node-card-Dum8zyHj.svg`})),Ye,Xe=e((()=>{Ye=`/projekte/Memory/assets/python-card-xA_4epsW.svg`})),Ze,Qe=e((()=>{Ze=`/projekte/Memory/assets/react-card-CIELOEMr.svg`})),$e,et=e((()=>{$e=`/projekte/Memory/assets/sass-card-DwnRYj6b.svg`})),tt,nt=e((()=>{tt=`/projekte/Memory/assets/terminal-card-B7_Z2NcV.svg`})),rt,it=e((()=>{rt=`/projekte/Memory/assets/ts-card-BKPozS6g.svg`})),at,ot=e((()=>{at=`/projekte/Memory/assets/vscode-card-fF042ORC.svg`})),st,ct=e((()=>{st=`/projekte/Memory/assets/vue-card-BoB3VO2b.svg`})),lt,ut=e((()=>{lt=`/projekte/Memory/assets/back-card-D-qRVjX3.svg`})),dt,ft=e((()=>{dt=`<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="16" height="16" rx="4" fill="#097FC5"/>
<path d="M4.625 14C4.31563 14 4.05078 13.8825 3.83047 13.6475C3.61016 13.4125 3.5 13.13 3.5 12.8V11.615C3.5 11.415 3.54219 11.23 3.62656 11.06C3.71094 10.89 3.82344 10.745 3.96406 10.625C4.61094 10.065 5.09609 9.5 5.41953 8.93C5.74297 8.36 5.97031 7.85 6.10156 7.4H5.1875C5.02813 7.4 4.89453 7.3425 4.78672 7.2275C4.67891 7.1125 4.625 6.97 4.625 6.8C4.625 6.63 4.67891 6.4875 4.78672 6.3725C4.89453 6.2575 5.02813 6.2 5.1875 6.2H5.89062C5.75938 5.98 5.65625 5.745 5.58125 5.495C5.50625 5.245 5.46875 4.98 5.46875 4.7C5.46875 3.95 5.71484 3.3125 6.20703 2.7875C6.69922 2.2625 7.29688 2 8 2C8.70312 2 9.30078 2.2625 9.79297 2.7875C10.2852 3.3125 10.5312 3.95 10.5312 4.7C10.5312 4.98 10.4938 5.245 10.4188 5.495C10.3438 5.745 10.2406 5.98 10.1094 6.2H10.8125C10.9719 6.2 11.1055 6.2575 11.2133 6.3725C11.3211 6.4875 11.375 6.63 11.375 6.8C11.375 6.97 11.3211 7.1125 11.2133 7.2275C11.1055 7.3425 10.9719 7.4 10.8125 7.4H9.89844C10.0297 7.85 10.257 8.36 10.5805 8.93C10.9039 9.5 11.3891 10.065 12.0359 10.625C12.1766 10.745 12.2891 10.89 12.3734 11.06C12.4578 11.23 12.5 11.415 12.5 11.615V12.8C12.5 13.13 12.3898 13.4125 12.1695 13.6475C11.9492 13.8825 11.6844 14 11.375 14H4.625ZM4.625 12.8H11.375V11.6C10.5125 10.88 9.88906 10.1375 9.50469 9.3725C9.12031 8.6075 8.8625 7.95 8.73125 7.4H7.26875C7.1375 7.95 6.87969 8.6075 6.49531 9.3725C6.11094 10.1375 5.4875 10.88 4.625 11.6V12.8ZM8 6.2C8.39375 6.2 8.72656 6.055 8.99844 5.765C9.27031 5.475 9.40625 5.12 9.40625 4.7C9.40625 4.28 9.27031 3.925 8.99844 3.635C8.72656 3.345 8.39375 3.2 8 3.2C7.60625 3.2 7.27344 3.345 7.00156 3.635C6.72969 3.925 6.59375 4.28 6.59375 4.7C6.59375 5.12 6.72969 5.475 7.00156 5.765C7.27344 6.055 7.60625 6.2 8 6.2Z" fill="white"/>
</svg>
`})),pt,mt=e((()=>{pt=`/projekte/Memory/assets/brezel-card-CXqqkZs-.svg`})),ht,gt=e((()=>{ht=`/projekte/Memory/assets/cake-card-BXMN5G8t.svg`})),_t,vt=e((()=>{_t=`/projekte/Memory/assets/chicken-card-V3orblRE.svg`})),yt,bt=e((()=>{yt=`/projekte/Memory/assets/chocolate-card-QAzOvrHx.svg`})),xt,St=e((()=>{xt=`/projekte/Memory/assets/corndog-card-CwpjZjE3.svg`})),Ct,wt=e((()=>{Ct=`/projekte/Memory/assets/donut-card-C0Ssqpoo.svg`})),Tt,Et=e((()=>{Tt=`/projekte/Memory/assets/hamburger-card-CjV68Ggw.svg`})),Dt,Ot=e((()=>{Dt=`/projekte/Memory/assets/icecream-card-CoO_ylkx.svg`})),kt,At=e((()=>{kt=`/projekte/Memory/assets/macron-card-D9lMrSKW.svg`})),jt,Mt=e((()=>{jt=`/projekte/Memory/assets/muffin-card-DO8Rb5nk.svg`})),Nt,Pt=e((()=>{Nt=`/projekte/Memory/assets/pizza-card-CCl09bmZ.svg`})),Ft,It=e((()=>{Ft=`/projekte/Memory/assets/pommes-card-KiUYGabn.svg`})),Lt,Rt=e((()=>{Lt=`/projekte/Memory/assets/pudding-card-Ct1M7kVT.svg`})),zt,Bt=e((()=>{zt=`/projekte/Memory/assets/salad-card-8HQ_A0VA.svg`})),Vt,Ht=e((()=>{Vt=`/projekte/Memory/assets/sandwich-card-Z1FA70DW.svg`})),Ut,Wt=e((()=>{Ut=`/projekte/Memory/assets/sushi-card-DUXi4ArE.svg`})),Gt,Kt=e((()=>{Gt=`/projekte/Memory/assets/tacco-card-D5AQdy9w.svg`})),qt,Jt=e((()=>{qt=`/projekte/Memory/assets/wrao-card-CLUKRYIs.svg`})),Yt,Xt=e((()=>{Yt=`<main
  class="game-screen {{GAME_THEME_CLASS_NAME}} {{BOARD_SIZE_CLASS_NAME}}"
  aria-labelledby="game-title"
>
  <h1 id="game-title" class="game-screen__sr-only">Game</h1>
  <div class="game-screen__canvas">
    <section class="game-screen__board-area" aria-label="Game board">
      <div
        class="game-screen__board-grid"
        id="game-board"
        data-board-size="{{BOARD_SIZE}}"
      >
        {{BOARD_CARDS}}
      </div>
    </section>
    {{HUD_MARKUP}} {{EXIT_MODAL_MARKUP}}
  </div>
</main>
`})),j,Zt=e((()=>{j=`<!-- Reusable game fragments -->
<template id="game-hud-code-vibes">
  <div class="game-screen__hud">
    <div class="game-screen__topbar">
      <div class="game-screen__scoreboard" aria-label="Scoreboard">
        <span class="game-screen__score game-screen__score--blue">
          <span class="game-screen__score-icon" aria-hidden="true"
            >{{PLAYER_LABEL_ICON}}</span
          >
          <span>Blue</span>
          <span class="game-screen__score-value" data-score-player="blue"
            >0</span
          >
        </span>
        <span class="game-screen__score game-screen__score--orange">
          <span class="game-screen__score-icon" aria-hidden="true"
            >{{PLAYER_LABEL_ICON}}</span
          >
          <span>Orange</span>
          <span class="game-screen__score-value" data-score-player="orange"
            >0</span
          >
        </span>
      </div>

      <div class="game-screen__current-player" aria-label="Current player">
        <span class="game-screen__current-player-text">Current player:</span>
        <span
          class="game-screen__current-player-marker{{PLAYER_MARKER_CLASS_NAME}}"
          data-current-player-marker
          aria-hidden="true"
        >
          {{PLAYER_LABEL_ICON}}
        </span>
      </div>

      <button
        id="game-exit-button"
        class="game-screen__exit-button"
        type="button"
        aria-label="Exit game"
      >
        <img
          class="game-screen__exit-button-image"
          src="{{EXIT_BUTTON_SRC}}"
          alt=""
          aria-hidden="true"
        />
      </button>
    </div>
  </div>
</template>

<template id="game-hud-foods">
  <div class="game-screen__hud game-screen__hud--foods">
    <div class="game-screen__foods-topbar">
      <div class="game-screen__scoreboard" aria-label="Scoreboard">
        <span class="game-screen__score game-screen__score--orange">
          <span class="game-screen__score-icon" aria-hidden="true"
            >{{FOODS_SCORE_ICON}}</span
          >
          <span class="game-screen__score-value" data-score-player="orange"
            >0</span
          >
        </span>
        <span class="game-screen__score game-screen__score--blue">
          <span class="game-screen__score-icon" aria-hidden="true"
            >{{FOODS_SCORE_ICON}}</span
          >
          <span class="game-screen__score-value" data-score-player="blue"
            >0</span
          >
        </span>
      </div>

      <div class="game-screen__current-player" aria-label="Current player">
        <span class="game-screen__current-player-text">Current player:</span>
        <span
          class="game-screen__current-player-marker{{PLAYER_MARKER_CLASS_NAME}}"
          data-current-player-marker
          aria-hidden="true"
        >
          {{FOODS_PLAYER_MARKER_ICON}}
        </span>
      </div>

      <button
        id="game-exit-button"
        class="game-screen__exit-button game-screen__exit-button--foods"
        type="button"
        aria-label="Exit game"
      >
        <img
          class="game-screen__exit-button-image game-screen__exit-button-image--foods game-screen__exit-button-image--foods-default"
          src="{{FOODS_EXIT_HEADER_BUTTON_SRC}}"
          alt=""
          aria-hidden="true"
        />
        <img
          class="game-screen__exit-button-image game-screen__exit-button-image--foods game-screen__exit-button-image--foods-hover"
          src="{{FOODS_EXIT_HEADER_BUTTON_HOVER_SRC}}"
          alt=""
          aria-hidden="true"
        />
      </button>
    </div>
  </div>
</template>

<template id="game-hud-gaming">
  <div class="game-screen__hud game-screen__hud--gaming">
    <div class="game-screen--gaming game-screen__gaming-topbar">
      <div class="game-screen__scoreboard" aria-label="Scoreboard">
        <span class="game-screen__score game-screen__score--orange">
          <span class="game-screen__score-icon" aria-hidden="true"
            >{{GAMING_SCORE_ICON}}</span
          >
          <span class="game-screen__score-value" data-score-player="orange"
            >0</span
          >
        </span>
        <span class="game-screen__score game-screen__score--blue">
          <span class="game-screen__score-icon" aria-hidden="true"
            >{{GAMING_SCORE_ICON}}</span
          >
          <span class="game-screen__score-value" data-score-player="blue"
            >0</span
          >
        </span>
      </div>

      <div class="game-screen__current-player" aria-label="Current player">
        <span class="game-screen__current-player-text">Current player:</span>
        <span
          class="game-screen__current-player-marker{{PLAYER_MARKER_CLASS_NAME}}"
          data-current-player-marker
          aria-hidden="true"
        >
          {{GAMING_PLAYER_MARKER_ICON}}
        </span>
      </div>

      <button
        id="game-exit-button"
        class="game-screen__exit-button game-screen__exit-button--gaming"
        type="button"
        aria-label="Exit game"
      >
        <img
          class="game-screen__exit-button-image game-screen__exit-button-image--gaming game-screen__exit-button-image--gaming-default"
          src="{{GAMING_EXIT_BUTTON_SRC}}"
          alt=""
          aria-hidden="true"
        />
      </button>
    </div>
  </div>
</template>

<template id="game-exit-modal-code-vibes">
  <div class="game-screen__exit-modal" data-exit-modal hidden>
    <div
      class="game-screen__exit-modal-panel"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-modal-title"
    >
      <h2 id="exit-modal-title" class="game-screen__exit-modal-title">
        Are you sure you want to quit the game?
      </h2>

      <div class="game-screen__exit-modal-actions">
        <button
          type="button"
          class="game-screen__modal-button game-screen__modal-button--back"
          data-exit-cancel
          aria-label="Back to game"
        >
          <img
            class="game-screen__modal-button-image"
            src="{{BACK_TO_GAME_BUTTON_SRC}}"
            alt=""
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          class="game-screen__modal-button game-screen__modal-button--exit"
          data-exit-confirm
          aria-label="Exit game"
        >
          <img
            class="game-screen__modal-button-image"
            src="{{EXIT_GAME_BUTTON_SRC}}"
            alt=""
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  </div>
</template>

<template id="game-exit-modal-foods">
  <div
    class="game-screen__exit-modal game-screen__exit-modal--foods"
    data-exit-modal
    hidden
  >
    <div
      class="game-screen__exit-modal-panel game-screen__exit-modal-panel--foods"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-modal-title"
    >
      <h2
        id="exit-modal-title"
        class="game-screen__exit-modal-title game-screen__exit-modal-title--foods"
      >
        Are you sure you want to quit the game?
      </h2>

      <div
        class="game-screen__exit-modal-actions game-screen__exit-modal-actions--foods"
      >
        <button
          type="button"
          class="game-screen__modal-button game-screen__modal-button--foods game-screen__modal-button--back"
          data-exit-cancel
          aria-label="Back to game"
        >
          <img
            class="game-screen__modal-button-image game-screen__modal-button-image--foods game-screen__modal-button-image--foods-back game-screen__modal-button-image--foods-default"
            src="{{FOODS_BACK_TO_GAME_BUTTON_SRC}}"
            alt=""
            aria-hidden="true"
          />
          <img
            class="game-screen__modal-button-image game-screen__modal-button-image--foods game-screen__modal-button-image--foods-back game-screen__modal-button-image--foods-hover"
            src="{{FOODS_BACK_TO_GAME_BUTTON_HOVER_SRC}}"
            alt=""
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          class="game-screen__modal-button game-screen__modal-button--foods game-screen__modal-button--exit"
          data-exit-confirm
          aria-label="Exit game"
        >
          <img
            class="game-screen__modal-button-image game-screen__modal-button-image--foods game-screen__modal-button-image--foods-exit game-screen__modal-button-image--foods-default"
            src="{{FOODS_EXIT_OVERLAY_BUTTON_SRC}}"
            alt=""
            aria-hidden="true"
          />
          <img
            class="game-screen__modal-button-image game-screen__modal-button-image--foods game-screen__modal-button-image--foods-exit game-screen__modal-button-image--foods-hover"
            src="{{FOODS_EXIT_OVERLAY_BUTTON_HOVER_SRC}}"
            alt=""
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  </div>
</template>

<template id="game-exit-modal-gaming">
  <div
    class="game-screen__exit-modal game-screen__exit-modal--gaming"
    data-exit-modal
    hidden
  >
    <div
      class="game-screen__exit-modal-panel game-screen__exit-modal-panel--gaming"
      role="dialog"
      aria-modal="true"
      aria-labelledby="exit-modal-title"
    >
      <h2
        id="exit-modal-title"
        class="game-screen__exit-modal-title game-screen__exit-modal-title--gaming"
      >
        Are you sure you want to quit the game?
      </h2>

      <div
        class="game-screen__exit-modal-actions game-screen__exit-modal-actions--gaming"
      >
        <button
          type="button"
          class="game-screen__modal-button game-screen__modal-button--gaming game-screen__modal-button--back"
          data-exit-cancel
          aria-label="Back to game"
        >
          <img
            class="game-screen__modal-button-image game-screen__modal-button-image--gaming game-screen__modal-button-image--gaming-back game-screen__modal-button-image--gaming-default"
            src="{{GAMING_BACK_TO_GAME_BUTTON_SRC}}"
            alt=""
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          class="game-screen__modal-button game-screen__modal-button--gaming game-screen__modal-button--exit"
          data-exit-confirm
          aria-label="Exit game"
        >
          <img
            class="game-screen__modal-button-image game-screen__modal-button-image--gaming game-screen__modal-button-image--gaming-exit game-screen__modal-button-image--gaming-default"
            src="{{GAMING_EXIT_OVERLAY_BUTTON_SRC}}"
            alt=""
            aria-hidden="true"
          />
        </button>
      </div>
    </div>
  </div>
</template>

<template id="game-card">
  <button
    class="game-card"
    type="button"
    data-card-index="{{CARD_INDEX}}"
    data-card-icon="{{CARD_ICON}}"
  >
    <span class="game-card__inner">
      <span
        class="game-card__face game-card__face--front"
        style="background-image: url('{{BACK_CARD_SPRITE}}')"
        aria-hidden="true"
      ></span>
      <span
        class="game-card__face game-card__face--back"
        style="background-image: url('{{CARD_ICON}}')"
        aria-hidden="true"
      ></span>
    </span>
  </button>
</template>
`})),Qt,$t=e((()=>{Qt=`/projekte/Memory/assets/back-card-CeIF7-Su.png`})),en,tn=e((()=>{en=`/projekte/Memory/assets/squid_game_circle-CI3jNTRh.png`})),nn,rn=e((()=>{nn=`/projekte/Memory/assets/squid_game_square-yTOz1BAu.png`})),an,on=e((()=>{an=`/projekte/Memory/assets/squid_game_triangle-CsYbqXpk.png`})),sn,cn=e((()=>{sn=`/projekte/Memory/assets/banana-OPMimivJ.png`})),ln,un=e((()=>{ln=`/projekte/Memory/assets/dices-7f_VxslN.png`})),dn,fn=e((()=>{dn=`/projekte/Memory/assets/game_controller-3UZQVG7O.png`})),pn,mn=e((()=>{pn=`/projekte/Memory/assets/gameboy-C0xA3Y1A.png`})),hn,gn=e((()=>{hn=`/projekte/Memory/assets/labyrinth-BBnG2KIP.png`})),_n,vn=e((()=>{_n=`/projekte/Memory/assets/medaille-ByPQJsJN.png`})),yn,bn=e((()=>{yn=`/projekte/Memory/assets/minecraft-Bgi4gQng.png`})),xn,Sn=e((()=>{xn=`/projekte/Memory/assets/mushroom-Cf5s4fzY.png`})),Cn,wn=e((()=>{Cn=`/projekte/Memory/assets/pacman_spirit-dc5D1czT.png`})),Tn,En=e((()=>{Tn=`/projekte/Memory/assets/pacman_spirit-dc5D1czT.png`})),Dn,On=e((()=>{Dn=`/projekte/Memory/assets/play-7NV8_WRJ.png`})),kn,An=e((()=>{kn=`/projekte/Memory/assets/puzzle-CNgHGck_.png`})),jn,Mn=e((()=>{jn=`/projekte/Memory/assets/skat_card-CSyzkvyr.png`})),Nn,Pn=e((()=>{Nn=`/projekte/Memory/assets/snake-BAQgvjS_.png`})),Fn,In=e((()=>{Fn=`/projekte/Memory/assets/star-CpDmlQfY.png`}));function Ln(e){let t=v(e.theme),n=se(e.theme),r=e.boardSize??`16`,i=Qn(r),a=Yn(r,t),o=e.player===`orange`?` is-orange`:` is-blue`,s=t===`foods`?Bn(o):t===`gaming`?Vn(o):Rn(o);return h(Yt,{BOARD_CARDS:a,BOARD_SIZE:r,BOARD_SIZE_CLASS_NAME:i,EXIT_MODAL_MARKUP:Gn(t),GAME_THEME_CLASS_NAME:n,HUD_MARKUP:s})}function Rn(e){return h($n,{EXIT_BUTTON_SRC:pe,PLAYER_LABEL_ICON:zn(),PLAYER_MARKER_CLASS_NAME:e})}function zn(){return y.replace(/fill="#2BB1FF"/gi,`fill="currentColor"`).trim()}function Bn(e){let t=Un();return h(er,{FOODS_EXIT_HEADER_BUTTON_HOVER_SRC:be,FOODS_EXIT_HEADER_BUTTON_SRC:ve,FOODS_PLAYER_MARKER_ICON:Wn(),FOODS_SCORE_ICON:t,PLAYER_MARKER_CLASS_NAME:e})}function Vn(e){let t=Un();return h(tr,{GAMING_EXIT_BUTTON_SRC:w,GAMING_PLAYER_MARKER_ICON:Hn(),GAMING_SCORE_ICON:t,PLAYER_MARKER_CLASS_NAME:e})}function Hn(){return dt.replace(/fill="#097FC5"/gi,`fill="currentColor"`).trim()}function Un(){return b.replace(/<rect[^>]*fill="#097FC5"[^>]*\/>\s*/gi,``).replace(/fill="white"/gi,`fill="currentColor"`).trim()}function Wn(){return b.replace(/fill="#097FC5"/gi,`fill="currentColor"`).trim()}function Gn(e){return e===`foods`?qn():e===`gaming`?Jn():Kn()}function Kn(){return h(nr,{BACK_TO_GAME_BUTTON_SRC:x,EXIT_GAME_BUTTON_SRC:ge})}function qn(){return h(rr,{FOODS_BACK_TO_GAME_BUTTON_HOVER_SRC:S,FOODS_BACK_TO_GAME_BUTTON_SRC:Se,FOODS_EXIT_OVERLAY_BUTTON_HOVER_SRC:D,FOODS_EXIT_OVERLAY_BUTTON_SRC:C})}function Jn(){return h(ir,{GAMING_BACK_TO_GAME_BUTTON_SRC:T,GAMING_EXIT_OVERLAY_BUTTON_SRC:E})}function Yn(e,t){let n=Number.parseInt(e,10),r=Number.isFinite(n)&&n>0?n:16,i=M[t],a=Xn(Math.floor(r/2),t);return Zn([...a,...a]).map((e,t)=>h(ar,{BACK_CARD_SPRITE:i.backCardSprite,CARD_ICON:e,CARD_INDEX:String(t)})).join(``)}function Xn(e,t){let n=M[t].faceIcons;return Array.from({length:e},(e,t)=>n[t%n.length])}function Zn(e){let t=[...e];for(let e=t.length-1;e>0;--e){let n=Math.floor(Math.random()*(e+1));[t[e],t[n]]=[t[n],t[e]]}return t}function Qn(e){return e===`24`?`game-screen--board-24`:e===`36`?`game-screen--board-36`:`game-screen--board-16`}var M,$n,er,tr,nr,rr,ir,ar,or=e((()=>{_(),ue(),de(),fe(),me(),he(),_e(),ye(),xe(),Ce(),we(),Te(),Ee(),De(),Oe(),ke(),Ae(),je(),Me(),Pe(),Ie(),Re(),Be(),He(),We(),Ke(),Je(),Xe(),Qe(),et(),nt(),it(),ot(),ct(),ut(),ft(),mt(),gt(),vt(),bt(),St(),wt(),Et(),Ot(),At(),Mt(),Pt(),It(),Rt(),Bt(),Ht(),Wt(),Kt(),Jt(),Xt(),Zt(),$t(),tn(),rn(),on(),cn(),un(),fn(),mn(),gn(),vn(),bn(),Sn(),wn(),En(),On(),An(),Mn(),Pn(),In(),M={"code-vibes":{backCardSprite:O,faceIcons:[k,A,Ne,Fe,Le,ze,Ve,Ue,Ge,qe,Ye,Ze,$e,tt,rt,at,st]},foods:{backCardSprite:lt,faceIcons:[pt,ht,_t,yt,xt,Ct,Tt,Dt,kt,jt,Nt,Ft,Lt,zt,Vt,Ut,Gt,qt]},gaming:{backCardSprite:Qt,faceIcons:[en,nn,an,sn,ln,dn,pn,hn,_n,yn,xn,Cn,Tn,Dn,kn,jn,Nn,Fn]}},$n=g(j,`game-hud-code-vibes`),er=g(j,`game-hud-foods`),tr=g(j,`game-hud-gaming`),nr=g(j,`game-exit-modal-code-vibes`),rr=g(j,`game-exit-modal-foods`),ir=g(j,`game-exit-modal-gaming`),ar=g(j,`game-card`)}));function sr(e){let t=r();e.innerHTML=Ln(t),cr(e),dr(e,t.player??`blue`)}function cr(e){let t=lr(e);t&&ur(t)}function lr(e){let t=e.querySelector(Nr),n=e.querySelector(Pr),r=e.querySelector(Fr),i=e.querySelector(Ir),a=e.querySelector(Lr);return!t||!n||!r||!i||!a?null:{exitButton:t,exitModal:n,backToGameButton:r,confirmExitButton:i,gameScreen:a}}function ur(e){e.exitButton.addEventListener(`click`,()=>{N(e,!0)}),e.backToGameButton.addEventListener(`click`,()=>{N(e,!1)}),e.confirmExitButton.addEventListener(`click`,()=>{window.location.hash=`#settings`}),document.addEventListener(`keydown`,t=>{t.key===`Escape`&&!e.exitModal.hidden&&N(e,!1)})}function N(e,t){e.exitModal.hidden=!t,e.gameScreen.classList.toggle(Rr,t),document.body.style.overflow=t?`hidden`:``}function dr(e,t){let n=fr(e);if(n.length===0)return;let r=pr(t);F(e,r),mr(e,n,r)}function fr(e){return Array.from(e.querySelectorAll(zr))}function pr(e){return{currentPlayer:e,firstFlippedCard:null,secondFlippedCard:null,isTurnLocked:!1,scores:{blue:0,orange:0}}}function mr(e,t,n){t.forEach(r=>{r.addEventListener(`click`,()=>{hr(e,t.length,n,r)})})}function hr(e,t,n,r){if(!gr(n,r)){if(Cr(r),r.disabled=!0,!n.firstFlippedCard){n.firstFlippedCard=r;return}_r(n,r),vr(e,t,n)}}function gr(e,t){return e.isTurnLocked||t.classList.contains(I)||t.classList.contains(L)}function _r(e,t){e.secondFlippedCard=t,e.isTurnLocked=!0}function vr(e,t,n){if(yr(n)){Tr(e,t,n);return}br(e,n)}function yr(e){return!e.firstFlippedCard||!e.secondFlippedCard?!1:wr(e.firstFlippedCard,e.secondFlippedCard)}function br(e,t){window.setTimeout(()=>{xr(t.firstFlippedCard),xr(t.secondFlippedCard),Sr(t),P(t),F(e,t)},Vr)}function xr(e){e?.classList.contains(I)&&(Cr(e),e.disabled=!1)}function Sr(e){e.currentPlayer=e.currentPlayer===`blue`?`orange`:`blue`}function Cr(e){e.classList.toggle(I)}function wr(e,t){let n=e.dataset.cardIcon,r=t.dataset.cardIcon;return!!(n&&r&&n===r)}function Tr(e,t,n){let r=Er(n);if(!r){P(n);return}Dr(r),Or(n),P(n),F(e,n),kr(e,t,n)}function Er(e){return!e.firstFlippedCard||!e.secondFlippedCard?null:[e.firstFlippedCard,e.secondFlippedCard]}function Dr(e){e.forEach(e=>{e.classList.add(L),e.disabled=!0})}function Or(e){e.scores[e.currentPlayer]+=1}function kr(e,t,n){e.querySelectorAll(`.${L}`).length===t&&Ar(n)}function Ar(e){window.setTimeout(()=>{re(jr(e)),window.location.hash=`#game-over`},Hr)}function jr(e){return{blueScore:e.scores.blue,orangeScore:e.scores.orange}}function P(e){e.firstFlippedCard=null,e.secondFlippedCard=null,e.isTurnLocked=!1}function F(e,t){Mr(e,`blue`,t.scores.blue),Mr(e,`orange`,t.scores.orange);let n=e.querySelector(Br);n&&(n.classList.toggle(`is-orange`,t.currentPlayer===`orange`),n.classList.toggle(`is-blue`,t.currentPlayer===`blue`))}function Mr(e,t,n){let r=e.querySelectorAll(`[data-score-player="${t}"]`);r.length!==0&&r.forEach(e=>{e.textContent=String(n)})}var Nr,Pr,Fr,Ir,Lr,Rr,zr,Br,I,L,Vr,Hr,Ur=e((()=>{f(),m(),or(),Nr=`#game-exit-button`,Pr=`[data-exit-modal]`,Fr=`[data-exit-cancel]`,Ir=`[data-exit-confirm]`,Lr=`.game-screen`,Rr=`is-exit-modal-open`,zr=`.game-card`,Br=`[data-current-player-marker]`,I=`flipped`,L=`is-matched`,Vr=700,Hr=320})),Wr,Gr=e((()=>{Wr=`/projekte/Memory/assets/Confetti-Ze9Uy3By.svg`})),Kr,qr=e((()=>{Kr=`<svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
<rect width="16" height="16" rx="4" fill="#097FC5"/>
<path d="M4.625 14C4.31563 14 4.05078 13.8825 3.83047 13.6475C3.61016 13.4125 3.5 13.13 3.5 12.8V11.615C3.5 11.415 3.54219 11.23 3.62656 11.06C3.71094 10.89 3.82344 10.745 3.96406 10.625C4.61094 10.065 5.09609 9.5 5.41953 8.93C5.74297 8.36 5.97031 7.85 6.10156 7.4H5.1875C5.02813 7.4 4.89453 7.3425 4.78672 7.2275C4.67891 7.1125 4.625 6.97 4.625 6.8C4.625 6.63 4.67891 6.4875 4.78672 6.3725C4.89453 6.2575 5.02813 6.2 5.1875 6.2H5.89062C5.75938 5.98 5.65625 5.745 5.58125 5.495C5.50625 5.245 5.46875 4.98 5.46875 4.7C5.46875 3.95 5.71484 3.3125 6.20703 2.7875C6.69922 2.2625 7.29688 2 8 2C8.70312 2 9.30078 2.2625 9.79297 2.7875C10.2852 3.3125 10.5312 3.95 10.5312 4.7C10.5312 4.98 10.4938 5.245 10.4188 5.495C10.3438 5.745 10.2406 5.98 10.1094 6.2H10.8125C10.9719 6.2 11.1055 6.2575 11.2133 6.3725C11.3211 6.4875 11.375 6.63 11.375 6.8C11.375 6.97 11.3211 7.1125 11.2133 7.2275C11.1055 7.3425 10.9719 7.4 10.8125 7.4H9.89844C10.0297 7.85 10.257 8.36 10.5805 8.93C10.9039 9.5 11.3891 10.065 12.0359 10.625C12.1766 10.745 12.2891 10.89 12.3734 11.06C12.4578 11.23 12.5 11.415 12.5 11.615V12.8C12.5 13.13 12.3898 13.4125 12.1695 13.6475C11.9492 13.8825 11.6844 14 11.375 14H4.625ZM4.625 12.8H11.375V11.6C10.5125 10.88 9.88906 10.1375 9.50469 9.3725C9.12031 8.6075 8.8625 7.95 8.73125 7.4H7.26875C7.1375 7.95 6.87969 8.6075 6.49531 9.3725C6.11094 10.1375 5.4875 10.88 4.625 11.6V12.8ZM8 6.2C8.39375 6.2 8.72656 6.055 8.99844 5.765C9.27031 5.475 9.40625 5.12 9.40625 4.7C9.40625 4.28 9.27031 3.925 8.99844 3.635C8.72656 3.345 8.39375 3.2 8 3.2C7.60625 3.2 7.27344 3.345 7.00156 3.635C6.72969 3.925 6.59375 4.28 6.59375 4.7C6.59375 5.12 6.72969 5.475 7.00156 5.765C7.27344 6.055 7.60625 6.2 8 6.2Z" fill="white"/>
</svg>
`})),Jr,Yr=e((()=>{Jr=`data:image/svg+xml,%3csvg%20width='200'%20height='250'%20viewBox='0%200%20200%20250'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M25%20250C18.125%20250%2012.2396%20247.552%207.34375%20242.656C2.44792%20237.76%200%20231.875%200%20225V200.312C0%20196.146%200.9375%20192.292%202.8125%20188.75C4.6875%20185.208%207.1875%20182.188%2010.3125%20179.688C24.6875%20168.021%2035.4688%20156.25%2042.6562%20144.375C49.8438%20132.5%2054.8958%20121.875%2057.8125%20112.5H37.5C33.9583%20112.5%2030.9896%20111.302%2028.5938%20108.906C26.1979%20106.51%2025%20103.542%2025%20100C25%2096.4583%2026.1979%2093.4896%2028.5938%2091.0938C30.9896%2088.6979%2033.9583%2087.5%2037.5%2087.5H53.125C50.2083%2082.9167%2047.9167%2078.0208%2046.25%2072.8125C44.5833%2067.6042%2043.75%2062.0833%2043.75%2056.25C43.75%2040.625%2049.2188%2027.3438%2060.1562%2016.4062C71.0938%205.46875%2084.375%200%20100%200C115.625%200%20128.906%205.46875%20139.844%2016.4062C150.781%2027.3438%20156.25%2040.625%20156.25%2056.25C156.25%2062.0833%20155.417%2067.6042%20153.75%2072.8125C152.083%2078.0208%20149.792%2082.9167%20146.875%2087.5H162.5C166.042%2087.5%20169.01%2088.6979%20171.406%2091.0938C173.802%2093.4896%20175%2096.4583%20175%20100C175%20103.542%20173.802%20106.51%20171.406%20108.906C169.01%20111.302%20166.042%20112.5%20162.5%20112.5H142.188C145.104%20121.875%20150.156%20132.5%20157.344%20144.375C164.531%20156.25%20175.312%20168.021%20189.688%20179.688C192.812%20182.188%20195.312%20185.208%20197.188%20188.75C199.062%20192.292%20200%20196.146%20200%20200.312V225C200%20231.875%20197.552%20237.76%20192.656%20242.656C187.76%20247.552%20181.875%20250%20175%20250H25ZM25%20225H175V200C155.833%20185%20141.979%20169.531%20133.438%20153.594C124.896%20137.656%20119.167%20123.958%20116.25%20112.5H83.75C80.8333%20123.958%2075.1042%20137.656%2066.5625%20153.594C58.0208%20169.531%2044.1667%20185%2025%20200V225ZM100%2087.5C108.75%2087.5%20116.146%2084.4792%20122.188%2078.4375C128.229%2072.3958%20131.25%2065%20131.25%2056.25C131.25%2047.5%20128.229%2040.1042%20122.188%2034.0625C116.146%2028.0208%20108.75%2025%20100%2025C91.25%2025%2083.8542%2028.0208%2077.8125%2034.0625C71.7708%2040.1042%2068.75%2047.5%2068.75%2056.25C68.75%2065%2071.7708%2072.3958%2077.8125%2078.4375C83.8542%2084.4792%2091.25%2087.5%20100%2087.5Z'%20fill='%232BB1FF'/%3e%3c/svg%3e`})),Xr,Zr=e((()=>{Xr=`data:image/svg+xml,%3csvg%20width='200'%20height='250'%20viewBox='0%200%20200%20250'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M25%20250C18.125%20250%2012.2396%20247.552%207.34375%20242.656C2.44792%20237.76%200%20231.875%200%20225V200.312C0%20196.146%200.9375%20192.292%202.8125%20188.75C4.6875%20185.208%207.1875%20182.188%2010.3125%20179.688C24.6875%20168.021%2035.4688%20156.25%2042.6562%20144.375C49.8438%20132.5%2054.8958%20121.875%2057.8125%20112.5H37.5C33.9583%20112.5%2030.9896%20111.302%2028.5938%20108.906C26.1979%20106.51%2025%20103.542%2025%20100C25%2096.4583%2026.1979%2093.4896%2028.5938%2091.0938C30.9896%2088.6979%2033.9583%2087.5%2037.5%2087.5H53.125C50.2083%2082.9167%2047.9167%2078.0208%2046.25%2072.8125C44.5833%2067.6042%2043.75%2062.0833%2043.75%2056.25C43.75%2040.625%2049.2188%2027.3438%2060.1562%2016.4062C71.0938%205.46875%2084.375%200%20100%200C115.625%200%20128.906%205.46875%20139.844%2016.4062C150.781%2027.3438%20156.25%2040.625%20156.25%2056.25C156.25%2062.0833%20155.417%2067.6042%20153.75%2072.8125C152.083%2078.0208%20149.792%2082.9167%20146.875%2087.5H162.5C166.042%2087.5%20169.01%2088.6979%20171.406%2091.0938C173.802%2093.4896%20175%2096.4583%20175%20100C175%20103.542%20173.802%20106.51%20171.406%20108.906C169.01%20111.302%20166.042%20112.5%20162.5%20112.5H142.188C145.104%20121.875%20150.156%20132.5%20157.344%20144.375C164.531%20156.25%20175.312%20168.021%20189.688%20179.688C192.812%20182.188%20195.312%20185.208%20197.188%20188.75C199.062%20192.292%20200%20196.146%20200%20200.312V225C200%20231.875%20197.552%20237.76%20192.656%20242.656C187.76%20247.552%20181.875%20250%20175%20250H25ZM25%20225H175V200C155.833%20185%20141.979%20169.531%20133.438%20153.594C124.896%20137.656%20119.167%20123.958%20116.25%20112.5H83.75C80.8333%20123.958%2075.1042%20137.656%2066.5625%20153.594C58.0208%20169.531%2044.1667%20185%2025%20200V225ZM100%2087.5C108.75%2087.5%20116.146%2084.4792%20122.188%2078.4375C128.229%2072.3958%20131.25%2065%20131.25%2056.25C131.25%2047.5%20128.229%2040.1042%20122.188%2034.0625C116.146%2028.0208%20108.75%2025%20100%2025C91.25%2025%2083.8542%2028.0208%2077.8125%2034.0625C71.7708%2040.1042%2068.75%2047.5%2068.75%2056.25C68.75%2065%2071.7708%2072.3958%2077.8125%2078.4375C83.8542%2084.4792%2091.25%2087.5%20100%2087.5Z'%20fill='%23F58E39'/%3e%3c/svg%3e`})),Qr,$r=e((()=>{Qr=`/projekte/Memory/assets/winner-blue-player-BnTO72wG.svg`})),ei,ti=e((()=>{ei=`/projekte/Memory/assets/winner-orange-player-Dkcrdw62.svg`})),ni,ri=e((()=>{ni=`/projekte/Memory/assets/draw-title-CHNfmfrE.svg`})),ii,ai=e((()=>{ii=`/projekte/Memory/assets/draw-pawn-BK2kVJT6.svg`})),oi,si=e((()=>{oi=`/projekte/Memory/assets/home-button-DH4JdF9e.svg`})),ci,li=e((()=>{ci=`data:image/svg+xml,%3csvg%20width='272'%20height='310'%20viewBox='0%200%20272%20310'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20filter='url(%23filter0_d_2258_3991)'%3e%3crect%20width='260'%20height='298'%20transform='translate(3%203)'%20fill='%23F7E6D5'/%3e%3cpath%20d='M58%20277C51.125%20277%2045.2396%20274.552%2040.3438%20269.656C35.4479%20264.76%2033%20258.875%2033%20252V227.312C33%20223.146%2033.9375%20219.292%2035.8125%20215.75C37.6875%20212.208%2040.1875%20209.188%2043.3125%20206.688C57.6875%20195.021%2068.4688%20183.25%2075.6562%20171.375C82.8438%20159.5%2087.8958%20148.875%2090.8125%20139.5H70.5C66.9583%20139.5%2063.9896%20138.302%2061.5938%20135.906C59.1979%20133.51%2058%20130.542%2058%20127C58%20123.458%2059.1979%20120.49%2061.5938%20118.094C63.9896%20115.698%2066.9583%20114.5%2070.5%20114.5H86.125C83.2083%20109.917%2080.9167%20105.021%2079.25%2099.8125C77.5833%2094.6042%2076.75%2089.0833%2076.75%2083.25C76.75%2067.625%2082.2188%2054.3438%2093.1562%2043.4062C104.094%2032.4688%20117.375%2027%20133%2027C148.625%2027%20161.906%2032.4688%20172.844%2043.4062C183.781%2054.3438%20189.25%2067.625%20189.25%2083.25C189.25%2089.0833%20188.417%2094.6042%20186.75%2099.8125C185.083%20105.021%20182.792%20109.917%20179.875%20114.5H195.5C199.042%20114.5%20202.01%20115.698%20204.406%20118.094C206.802%20120.49%20208%20123.458%20208%20127C208%20130.542%20206.802%20133.51%20204.406%20135.906C202.01%20138.302%20199.042%20139.5%20195.5%20139.5H175.188C178.104%20148.875%20183.156%20159.5%20190.344%20171.375C197.531%20183.25%20208.312%20195.021%20222.688%20206.688C225.812%20209.188%20228.312%20212.208%20230.188%20215.75C232.062%20219.292%20233%20223.146%20233%20227.312V252C233%20258.875%20230.552%20264.76%20225.656%20269.656C220.76%20274.552%20214.875%20277%20208%20277H58ZM58%20252H208V227C188.833%20212%20174.979%20196.531%20166.438%20180.594C157.896%20164.656%20152.167%20150.958%20149.25%20139.5H116.75C113.833%20150.958%20108.104%20164.656%2099.5625%20180.594C91.0208%20196.531%2077.1667%20212%2058%20227V252ZM133%20114.5C141.75%20114.5%20149.146%20111.479%20155.188%20105.438C161.229%2099.3958%20164.25%2092%20164.25%2083.25C164.25%2074.5%20161.229%2067.1042%20155.188%2061.0625C149.146%2055.0208%20141.75%2052%20133%2052C124.25%2052%20116.854%2055.0208%20110.812%2061.0625C104.771%2067.1042%20101.75%2074.5%20101.75%2083.25C101.75%2092%20104.771%2099.3958%20110.812%20105.438C116.854%20111.479%20124.25%20114.5%20133%20114.5Z'%20fill='%23097FC5'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_d_2258_3991'%20x='0'%20y='0'%20width='272'%20height='310'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'%20result='hardAlpha'/%3e%3cfeOffset%20dx='3'%20dy='3'/%3e%3cfeGaussianBlur%20stdDeviation='3'/%3e%3cfeComposite%20in2='hardAlpha'%20operator='out'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200.25%200'/%3e%3cfeBlend%20mode='normal'%20in2='BackgroundImageFix'%20result='effect1_dropShadow_2258_3991'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='effect1_dropShadow_2258_3991'%20result='shape'/%3e%3c/filter%3e%3c/defs%3e%3c/svg%3e`})),ui,di=e((()=>{ui=`data:image/svg+xml,%3csvg%20width='272'%20height='310'%20viewBox='0%200%20272%20310'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cg%20filter='url(%23filter0_d_2258_3917)'%3e%3crect%20width='260'%20height='298'%20transform='translate(3%203)'%20fill='%23F7E6D5'/%3e%3cpath%20d='M58%20277C51.125%20277%2045.2396%20274.552%2040.3438%20269.656C35.4479%20264.76%2033%20258.875%2033%20252V227.312C33%20223.146%2033.9375%20219.292%2035.8125%20215.75C37.6875%20212.208%2040.1875%20209.188%2043.3125%20206.688C57.6875%20195.021%2068.4688%20183.25%2075.6562%20171.375C82.8438%20159.5%2087.8958%20148.875%2090.8125%20139.5H70.5C66.9583%20139.5%2063.9896%20138.302%2061.5938%20135.906C59.1979%20133.51%2058%20130.542%2058%20127C58%20123.458%2059.1979%20120.49%2061.5938%20118.094C63.9896%20115.698%2066.9583%20114.5%2070.5%20114.5H86.125C83.2083%20109.917%2080.9167%20105.021%2079.25%2099.8125C77.5833%2094.6042%2076.75%2089.0833%2076.75%2083.25C76.75%2067.625%2082.2188%2054.3438%2093.1562%2043.4062C104.094%2032.4688%20117.375%2027%20133%2027C148.625%2027%20161.906%2032.4688%20172.844%2043.4062C183.781%2054.3438%20189.25%2067.625%20189.25%2083.25C189.25%2089.0833%20188.417%2094.6042%20186.75%2099.8125C185.083%20105.021%20182.792%20109.917%20179.875%20114.5H195.5C199.042%20114.5%20202.01%20115.698%20204.406%20118.094C206.802%20120.49%20208%20123.458%20208%20127C208%20130.542%20206.802%20133.51%20204.406%20135.906C202.01%20138.302%20199.042%20139.5%20195.5%20139.5H175.188C178.104%20148.875%20183.156%20159.5%20190.344%20171.375C197.531%20183.25%20208.312%20195.021%20222.688%20206.688C225.812%20209.188%20228.312%20212.208%20230.188%20215.75C232.062%20219.292%20233%20223.146%20233%20227.312V252C233%20258.875%20230.552%20264.76%20225.656%20269.656C220.76%20274.552%20214.875%20277%20208%20277H58ZM58%20252H208V227C188.833%20212%20174.979%20196.531%20166.438%20180.594C157.896%20164.656%20152.167%20150.958%20149.25%20139.5H116.75C113.833%20150.958%20108.104%20164.656%2099.5625%20180.594C91.0208%20196.531%2077.1667%20212%2058%20227V252ZM133%20114.5C141.75%20114.5%20149.146%20111.479%20155.188%20105.438C161.229%2099.3958%20164.25%2092%20164.25%2083.25C164.25%2074.5%20161.229%2067.1042%20155.188%2061.0625C149.146%2055.0208%20141.75%2052%20133%2052C124.25%2052%20116.854%2055.0208%20110.812%2061.0625C104.771%2067.1042%20101.75%2074.5%20101.75%2083.25C101.75%2092%20104.771%2099.3958%20110.812%20105.438C116.854%20111.479%20124.25%20114.5%20133%20114.5Z'%20fill='%23F58E39'/%3e%3c/g%3e%3cdefs%3e%3cfilter%20id='filter0_d_2258_3917'%20x='0'%20y='0'%20width='272'%20height='310'%20filterUnits='userSpaceOnUse'%20color-interpolation-filters='sRGB'%3e%3cfeFlood%20flood-opacity='0'%20result='BackgroundImageFix'/%3e%3cfeColorMatrix%20in='SourceAlpha'%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%20127%200'%20result='hardAlpha'/%3e%3cfeOffset%20dx='3'%20dy='3'/%3e%3cfeGaussianBlur%20stdDeviation='3'/%3e%3cfeComposite%20in2='hardAlpha'%20operator='out'/%3e%3cfeColorMatrix%20type='matrix'%20values='0%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200%200.25%200'/%3e%3cfeBlend%20mode='normal'%20in2='BackgroundImageFix'%20result='effect1_dropShadow_2258_3917'/%3e%3cfeBlend%20mode='normal'%20in='SourceGraphic'%20in2='effect1_dropShadow_2258_3917'%20result='shape'/%3e%3c/filter%3e%3c/defs%3e%3c/svg%3e`})),fi,pi=e((()=>{fi=`/projekte/Memory/assets/draw-BqSovKPy.svg`})),mi,hi=e((()=>{mi=`/projekte/Memory/assets/pokal-C9nCIjMf.svg`})),gi,_i=e((()=>{gi=`data:image/svg+xml,%3csvg%20width='107'%20height='49'%20viewBox='0%200%20107%2049'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3crect%20x='1'%20y='1'%20width='105'%20height='47'%20rx='9'%20fill='%23ED1B76'%20fill-opacity='0.08'/%3e%3crect%20x='1'%20y='1'%20width='105'%20height='47'%20rx='9'%20stroke='%23E71C4F'%20stroke-width='2'/%3e%3cpath%20d='M21.14%2032V17.6H23.78V23.46H33.22V17.6H35.86V32H33.22V26.14H23.78V32H21.14ZM41.5917%2032C41.0851%2032%2040.6251%2031.8733%2040.2117%2031.62C39.7984%2031.3667%2039.4651%2031.0333%2039.2117%2030.62C38.9584%2030.2067%2038.8317%2029.7467%2038.8317%2029.24V23.16C38.8317%2022.6533%2038.9584%2022.1933%2039.2117%2021.78C39.4651%2021.3667%2039.7984%2021.0333%2040.2117%2020.78C40.6251%2020.5267%2041.0851%2020.4%2041.5917%2020.4H47.8517C48.3584%2020.4%2048.8184%2020.5267%2049.2317%2020.78C49.6584%2021.0333%2049.9917%2021.3667%2050.2317%2021.78C50.4851%2022.1933%2050.6117%2022.6533%2050.6117%2023.16V29.24C50.6117%2029.7467%2050.4851%2030.2067%2050.2317%2030.62C49.9917%2031.0333%2049.6651%2031.3667%2049.2517%2031.62C48.8384%2031.8733%2048.3717%2032%2047.8517%2032H41.5917ZM41.6917%2029.38H47.7517C47.8184%2029.38%2047.8717%2029.36%2047.9117%2029.32C47.9651%2029.2667%2047.9917%2029.2067%2047.9917%2029.14V23.26C47.9917%2023.1933%2047.9651%2023.14%2047.9117%2023.1C47.8717%2023.0467%2047.8184%2023.02%2047.7517%2023.02H41.6917C41.6251%2023.02%2041.5651%2023.0467%2041.5117%2023.1C41.4717%2023.14%2041.4517%2023.1933%2041.4517%2023.26V29.14C41.4517%2029.2067%2041.4717%2029.2667%2041.5117%2029.32C41.5651%2029.36%2041.6251%2029.38%2041.6917%2029.38ZM53.5394%2032V20.4H67.9194C68.4394%2020.4%2068.906%2020.5267%2069.3194%2020.78C69.7327%2021.0333%2070.0594%2021.3667%2070.2994%2021.78C70.5527%2022.1933%2070.6794%2022.6533%2070.6794%2023.16V32H68.0794V23.26C68.0794%2023.1933%2068.0527%2023.14%2067.9994%2023.1C67.946%2023.0467%2067.886%2023.02%2067.8194%2023.02H63.6794C63.6127%2023.02%2063.5527%2023.0467%2063.4994%2023.1C63.4594%2023.14%2063.4394%2023.1933%2063.4394%2023.26V32H60.7994V23.26C60.7994%2023.1933%2060.7727%2023.14%2060.7194%2023.1C60.6794%2023.0467%2060.626%2023.02%2060.5594%2023.02H56.3994C56.3327%2023.02%2056.2727%2023.0467%2056.2194%2023.1C56.1794%2023.14%2056.1594%2023.1933%2056.1594%2023.26V32H53.5394ZM76.0433%2032C75.5366%2032%2075.0766%2031.8733%2074.6633%2031.62C74.2499%2031.3667%2073.9166%2031.0333%2073.6633%2030.62C73.4099%2030.2067%2073.2833%2029.7467%2073.2833%2029.24V23.16C73.2833%2022.6533%2073.4099%2022.1933%2073.6633%2021.78C73.9166%2021.3667%2074.2499%2021.0333%2074.6633%2020.78C75.0766%2020.5267%2075.5366%2020.4%2076.0433%2020.4H82.3033C82.8099%2020.4%2083.2699%2020.5267%2083.6833%2020.78C84.11%2021.0333%2084.4433%2021.3667%2084.6833%2021.78C84.9366%2022.1933%2085.0633%2022.6533%2085.0633%2023.16V27.52H75.9033V29.14C75.9033%2029.2067%2075.9233%2029.2667%2075.9633%2029.32C76.0166%2029.36%2076.0766%2029.38%2076.1433%2029.38H85.0633V32H76.0433ZM75.9033%2025.16H82.4433V23.26C82.4433%2023.1933%2082.4166%2023.14%2082.3633%2023.1C82.3233%2023.0467%2082.2699%2023.02%2082.2033%2023.02H76.1433C76.0766%2023.02%2076.0166%2023.0467%2075.9633%2023.1C75.9233%2023.14%2075.9033%2023.1933%2075.9033%2023.26V25.16Z'%20fill='white'/%3e%3c/svg%3e`})),R,vi=e((()=>{R=`/projekte/Memory/assets/draw-zqZmnFp5.svg`})),yi,bi=e((()=>{yi=`<main
  class="game-over-screen {{THEME_CLASS_NAME}}"
  data-game-over-screen
  aria-labelledby="game-over-title"
>
  <section class="game-over-screen__intro">
    <div class="game-over-screen__banner">
      <h1 id="game-over-title" class="game-over-screen__title">Game Over</h1>
    </div>
    <h2 class="game-over-screen__subtitle">Final score</h2>
    {{SCORE_SUMMARY_MARKUP}}
  </section>

  <section class="game-over-screen__winner-page" aria-live="polite">
    {{CONFETTI_MARKUP}}

    <div class="game-over-screen__winner-content">
      {{WINNER_CONTENT_MARKUP}}

      <button
        type="button"
        class="game-over-screen__back-home-button"
        data-back-home-button
        aria-label="Back to home"
      >
        <img
          class="{{BACK_HOME_BUTTON_IMAGE_CLASS_NAME}}"
          src="{{BACK_HOME_BUTTON_SRC}}"
          alt=""
          aria-hidden="true"
        />
      </button>
    </div>
  </section>
</main>
`})),z,xi=e((()=>{z=`<!-- Reusable game-over fragments -->
<template id="game-over-confetti">
  <img
    class="game-over-screen__confetti"
    src="{{CONFETTI_SRC}}"
    alt=""
    aria-hidden="true"
  />
</template>

<template id="game-over-winner-code-vibes">
  {{WINNER_TITLE_MARKUP}} {{PLAYER_ICON_MARKUP}}
</template>

<template id="game-over-winner-title-code-vibes">
  <img
    class="game-over-screen__winner-title-image"
    src="{{WINNER_TITLE_SRC}}"
    alt="{{WINNER_TITLE_ALT}}"
  />
</template>

<template id="game-over-summary-code-vibes">
  <div class="game-over-screen__summary" aria-label="Final score">
    {{CODE_VIBES_BLUE_SCORE_ROW}} {{CODE_VIBES_ORANGE_SCORE_ROW}}
  </div>
</template>

<template id="game-over-winner-player-icon-code-vibes">
  <div class="game-over-screen__winner-icon">
    <img
      class="game-over-screen__winner-icon-image game-over-screen__winner-icon-image--code-vibes"
      src="{{WINNER_ICON_SRC}}"
      alt="{{WINNER_ICON_ALT}}"
    />
  </div>
</template>

<template id="game-over-winner-foods">
  {{WINNER_PREFIX_MARKUP}}
  <p class="game-over-screen__winner-player {{WINNER_PLAYER_CLASS_NAME}}">
    {{WINNER_LABEL}}
  </p>
  {{PLAYER_ICON_MARKUP}}
</template>

<template id="game-over-summary-foods">
  <div
    class="game-over-screen__summary game-over-screen__summary--foods"
    aria-label="Final score"
  >
    {{FOODS_ORANGE_SCORE_ROW}} {{FOODS_BLUE_SCORE_ROW}}
  </div>
</template>

<template id="game-over-winner-player-icon-foods">
  <div class="game-over-screen__winner-icon">
    <img
      class="game-over-screen__winner-icon-image"
      src="{{WINNER_ICON_SRC}}"
      alt="{{WINNER_ICON_ALT}}"
    />
  </div>
</template>

<template id="game-over-winner-gaming">
  {{WINNER_PREFIX_MARKUP}}

  <p class="game-over-screen__winner-player {{WINNER_PLAYER_CLASS_NAME}}">
    {{WINNER_LABEL}}
  </p>

  {{PLAYER_ICON_MARKUP}}
</template>

<template id="game-over-winner-player-icon-gaming">
  <div class="game-over-screen__winner-icon">
    <img
      class="game-over-screen__winner-icon-image"
      src="{{WINNER_ICON_SRC}}"
      alt="{{WINNER_ICON_ALT}}"
    />
  </div>
</template>

<template id="game-over-summary-gaming">
  <div
    class="game-over-screen__summary game-over-screen__summary--gaming"
    aria-label="Final score"
  >
    {{GAMING_ORANGE_SCORE_ROW}} {{GAMING_BLUE_SCORE_ROW}}
  </div>
</template>

<template id="game-over-summary-gaming-row">
  <div
    class="game-over-screen__gaming-score game-over-screen__gaming-score--{{PLAYER_COLOR}}"
  >
    <span class="game-over-screen__icon" aria-hidden="true">
      {{PLAYER_LABEL_ICON}}
    </span>

    <span class="game-over-screen__value"> {{PLAYER_SCORE}} </span>
  </div>
</template>

<template id="game-over-summary-foods-row">
  <div
    class="game-over-screen__foods-score game-over-screen__foods-score--{{PLAYER_COLOR}}"
  >
    <span class="game-over-screen__icon" aria-hidden="true"
      >{{PLAYER_LABEL_ICON}}</span
    >
    <span class="game-over-screen__value">{{PLAYER_SCORE}}</span>
  </div>
</template>

<template id="game-over-summary-code-vibes-row">
  <div
    class="game-over-screen__player game-over-screen__player--{{PLAYER_COLOR}}"
  >
    <span class="game-over-screen__icon" aria-hidden="true"
      >{{PLAYER_LABEL_ICON}}</span
    >
    <span class="game-over-screen__name">{{PLAYER_NAME}}</span>
    <span class="game-over-screen__value">{{PLAYER_SCORE}}</span>
  </div>
</template>
`}));function Si(e,t){let n=v(t),r=n===`foods`,i=n===`gaming`,a=Wi(e),o=Fi(e,n);return h(yi,{BACK_HOME_BUTTON_IMAGE_CLASS_NAME:Ui(r),BACK_HOME_BUTTON_SRC:Hi(r,i),CONFETTI_MARKUP:r||i?``:wi(),SCORE_SUMMARY_MARKUP:o,THEME_CLASS_NAME:r?`game-over-screen--foods`:i?`game-over-screen--gaming`:`game-over-screen--code-vibes`,WINNER_CONTENT_MARKUP:Ci(a,r,i)})}function Ci(e,t,n){return n?Oi(e):t?Di(e):Ei(e)}function wi(){return h(Gi,{CONFETTI_SRC:Wr})}function Ti(e){let t=e.className===`game-over-screen__winner-player--orange`;return`
    <img
      class="game-over-screen__winner-title-image"
      src="${e.isDraw?ni:t?ei:Qr}"
      alt="${e.label}"
    />
  `}function Ei(e){return h(Ki,{WINNER_TITLE_MARKUP:Ti(e),PLAYER_ICON_MARKUP:ji(e)})}function Di(e){return e.isDraw?`
      <div class="game-over-screen__winner-icon">
        <img
          class="game-over-screen__winner-icon-image"
          src="${fi}"
          alt="It's a DRAW"
        />
      </div>
    `:h(qi,{PLAYER_ICON_MARKUP:Ai(e),WINNER_LABEL:e.label,WINNER_PLAYER_CLASS_NAME:e.className,WINNER_PREFIX_MARKUP:`<p class="game-over-screen__winner-prefix">The winner is</p>`})}function Oi(e){return e.isDraw?`
      <p class="game-over-screen__winner-prefix">
        It's a
      </p>

      <p class="game-over-screen__winner-player game-over-screen__winner-player--draw">
        DRAW
      </p>

      <div class="game-over-screen__winner-icon">
        <img
          class="game-over-screen__winner-icon-image"
          src="${R}"
          alt="Draw"
        />
      </div>
    `:h(Ji,{PLAYER_ICON_MARKUP:ki(e),WINNER_LABEL:e.label,WINNER_PLAYER_CLASS_NAME:e.className,WINNER_PREFIX_MARKUP:`<p class="game-over-screen__winner-prefix">The winner is</p>`})}function ki(e){return h(Zi,{WINNER_ICON_SRC:e.isDraw?R:mi,WINNER_ICON_ALT:e.isDraw?`Draw`:`Winner Trophy`})}function Ai(e){let t=e.className===`game-over-screen__winner-player--orange`;return h(Xi,{WINNER_ICON_ALT:t?`Orange player icon`:`Blue player icon`,WINNER_ICON_SRC:t?ui:ci})}function ji(e){let t=e.className===`game-over-screen__winner-player--orange`,n=e.isDraw?ii:t?Xr:Jr;return h(Yi,{WINNER_ICON_ALT:e.isDraw?`Draw icon`:t?`Orange player icon`:`Blue player icon`,WINNER_ICON_SRC:n})}function Mi(){return y.replace(/fill="#2BB1FF"/gi,`fill="currentColor"`).trim()}function Ni(){return b.replace(/fill="#097FC5"/gi,`fill="currentColor"`).trim()}function Pi(){return Kr.replace(/fill="#097FC5"/gi,`fill="currentColor"`).trim()}function Fi(e,t){return t===`foods`?Ri(e):t===`gaming`?Li(e):Bi(e)}function Ii(e,t,n){return h(ta,{PLAYER_COLOR:e,PLAYER_LABEL_ICON:n,PLAYER_SCORE:String(t)})}function Li(e){let t=Pi();return h(ea,{GAMING_BLUE_SCORE_ROW:Ii(`blue`,e.blueScore,t),GAMING_ORANGE_SCORE_ROW:Ii(`orange`,e.orangeScore,t)})}function Ri(e){let t=Ni();return h(Qi,{FOODS_BLUE_SCORE_ROW:zi(`blue`,e.blueScore,t),FOODS_ORANGE_SCORE_ROW:zi(`orange`,e.orangeScore,t)})}function zi(e,t,n){return h(na,{PLAYER_COLOR:e,PLAYER_LABEL_ICON:n,PLAYER_SCORE:String(t)})}function Bi(e){let t=Mi();return h($i,{CODE_VIBES_BLUE_SCORE_ROW:Vi(`blue`,`Blue`,e.blueScore,t),CODE_VIBES_ORANGE_SCORE_ROW:Vi(`orange`,`Orange`,e.orangeScore,t)})}function Vi(e,t,n,r){return h(ra,{PLAYER_COLOR:e,PLAYER_LABEL_ICON:r,PLAYER_NAME:t,PLAYER_SCORE:String(n)})}function Hi(e,t){return e?oi:t?gi:x}function Ui(e){return e?`game-over-screen__back-home-button-image game-over-screen__back-home-button-image--foods`:`game-over-screen__back-home-button-image`}function Wi(e){return e.blueScore>e.orangeScore?{isDraw:!1,className:`game-over-screen__winner-player--blue`,label:`BLUE PLAYER`}:e.orangeScore>e.blueScore?{isDraw:!1,className:`game-over-screen__winner-player--orange`,label:`ORANGE PLAYER`}:{isDraw:!0,className:`game-over-screen__winner-player--draw`,label:`It's a DRAW`}}var Gi,Ki,qi,Ji,Yi,Xi,Zi,Qi,$i,ea,ta,na,ra,ia=e((()=>{_(),ue(),Gr(),de(),fe(),qr(),he(),Yr(),Zr(),$r(),ti(),ri(),ai(),si(),li(),di(),pi(),hi(),_i(),vi(),bi(),xi(),Gi=g(z,`game-over-confetti`),Ki=g(z,`game-over-winner-code-vibes`),qi=g(z,`game-over-winner-foods`),Ji=g(z,`game-over-winner-gaming`),Yi=g(z,`game-over-winner-player-icon-code-vibes`),Xi=g(z,`game-over-winner-player-icon-foods`),Zi=g(z,`game-over-winner-player-icon-gaming`),Qi=g(z,`game-over-summary-foods`),$i=g(z,`game-over-summary-code-vibes`),ea=g(z,`game-over-summary-gaming`),ta=g(z,`game-over-summary-gaming-row`),na=g(z,`game-over-summary-foods-row`),ra=g(z,`game-over-summary-code-vibes-row`)}));function aa(e){let t=ie();if(!t){window.location.hash=`#game`;return}e.innerHTML=Si(t,r().theme),oa(e),sa(e)}function oa(e){e.querySelector(da)?.addEventListener(`click`,()=>{oe(),window.location.hash=`#home`})}function sa(e){let t=e.querySelector(ua);t&&window.setTimeout(()=>{ca(e,t)},la)}function ca(e,t){!e.isConnected||window.location.hash!==`#game-over`||t.classList.add(fa)}var la,ua,da,fa,pa=e((()=>{m(),f(),ia(),la=3500,ua=`[data-game-over-screen]`,da=`[data-back-home-button]`,fa=`is-winner-visible`})),ma,ha=e((()=>{ma=`/projekte/Memory/assets/stadia_controller-CcsXEKot.svg`})),ga,_a=e((()=>{ga=`/projekte/Memory/assets/play-button-CNXT5xaq.svg`})),va,ya=e((()=>{va=`<main class="home-screen" aria-labelledby="home-title">
  <div class="home-screen__canvas">
    <section class="home-screen__content">
      <p class="home-screen__eyebrow">It's play time.</p>
      <h1 id="home-title" class="home-screen__title">Ready to play?</h1>
    </section>

    <button
      id="play-button"
      class="home-screen__play-button"
      type="button"
      aria-label="Open settings"
    >
      <img
        class="home-screen__play-button-base"
        src="{{PLAY_BUTTON_SRC}}"
        alt=""
        aria-hidden="true"
      />
      <img
        class="home-screen__play-button-controller"
        src="{{PLAY_BUTTON_SRC}}"
        alt=""
        aria-hidden="true"
      />
    </button>

    <img
      class="home-screen__controller"
      src="{{CONTROLLER_ICON_SRC}}"
      alt=""
      aria-hidden="true"
    />
  </div>
</main>
`}));function ba(){return h(va,{CONTROLLER_ICON_SRC:ma,PLAY_BUTTON_SRC:ga})}var xa=e((()=>{ha(),_a(),_(),ya()}));function Sa(e){e.innerHTML=ba(),Ca(e)}function Ca(e){let t=e.querySelector(Ta);t&&t.addEventListener(`click`,wa)}function wa(){window.location.hash=`#settings`}var Ta,Ea=e((()=>{xa(),Ta=`#play-button`})),Da,Oa=e((()=>{Da=`data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cmask%20id='mask0_2290_4600'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='0'%20y='0'%20width='32'%20height='32'%3e%3crect%20width='32'%20height='32'%20fill='%230635C9'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_2290_4600)'%3e%3cpath%20d='M5.29997%2026.4L4.16663%2025.9333C3.47775%2025.6444%203.01663%2025.1444%202.7833%2024.4333C2.54997%2023.7222%202.58886%2023.0222%202.89997%2022.3333L5.29997%2017.1333V26.4ZM10.6333%2029.3333C9.89997%2029.3333%209.27219%2029.0722%208.74997%2028.5499C8.22775%2028.0277%207.96663%2027.4%207.96663%2026.6666V18.6666L11.5%2028.4666C11.5666%2028.6222%2011.6333%2028.7722%2011.7%2028.9166C11.7666%2029.0611%2011.8555%2029.1999%2011.9666%2029.3333H10.6333ZM17.5%2029.1999C16.7889%2029.4666%2016.1%2029.4333%2015.4333%2029.1C14.7666%2028.7666%2014.3%2028.2444%2014.0333%2027.5333L8.09997%2011.2666C7.8333%2010.5555%207.85552%209.86106%208.16663%209.18328C8.47775%208.50551%208.98886%208.04439%209.69997%207.79995L19.7666%204.13328C20.4777%203.86662%2021.1666%203.89995%2021.8333%204.23328C22.5%204.56662%2022.9666%205.08884%2023.2333%205.79995L29.1666%2022.0666C29.4333%2022.7777%2029.4111%2023.4722%2029.1%2024.15C28.7889%2024.8277%2028.2777%2025.2888%2027.5666%2025.5333L17.5%2029.1999ZM14.6333%2013.3333C15.0111%2013.3333%2015.3277%2013.2055%2015.5833%2012.95C15.8389%2012.6944%2015.9666%2012.3777%2015.9666%2012C15.9666%2011.6222%2015.8389%2011.3055%2015.5833%2011.0499C15.3277%2010.7944%2015.0111%2010.6666%2014.6333%2010.6666C14.2555%2010.6666%2013.9389%2010.7944%2013.6833%2011.0499C13.4277%2011.3055%2013.3%2011.6222%2013.3%2012C13.3%2012.3777%2013.4277%2012.6944%2013.6833%2012.95C13.9389%2013.2055%2014.2555%2013.3333%2014.6333%2013.3333ZM16.5666%2026.6666L26.6333%2023L20.7%206.66662L10.6333%2010.3333L16.5666%2026.6666Z'%20fill='%230635C9'/%3e%3c/g%3e%3c/svg%3e`})),B,ka=e((()=>{B=`data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cmask%20id='mask0_2714_2769'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='0'%20y='0'%20width='24'%20height='24'%3e%3crect%20width='24'%20height='24'%20fill='%23D9D9D9'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_2714_2769)'%3e%3cpath%20d='M12%2022C9.2381%2022%206.88095%2021.0238%204.92857%2019.0714C2.97619%2017.119%202%2014.7619%202%2012C2%209.2381%202.97619%206.88095%204.92857%204.92857C6.88095%202.97619%209.2381%202%2012%202C14.7619%202%2017.119%202.97619%2019.0714%204.92857C21.0238%206.88095%2022%209.2381%2022%2012C22%2014.7619%2021.0238%2017.119%2019.0714%2019.0714C17.119%2021.0238%2014.7619%2022%2012%2022ZM12%2019.1429C13.9762%2019.1429%2015.6607%2018.4464%2017.0536%2017.0536C18.4464%2015.6607%2019.1429%2013.9762%2019.1429%2012C19.1429%2010.0238%2018.4464%208.33929%2017.0536%206.94643C15.6607%205.55357%2013.9762%204.85714%2012%204.85714C10.0238%204.85714%208.33929%205.55357%206.94643%206.94643C5.55357%208.33929%204.85714%2010.0238%204.85714%2012C4.85714%2013.9762%205.55357%2015.6607%206.94643%2017.0536C8.33929%2018.4464%2010.0238%2019.1429%2012%2019.1429Z'%20fill='%23303131'/%3e%3c/g%3e%3c/svg%3e`})),V,Aa=e((()=>{V=`data:image/svg+xml,%3csvg%20width='24'%20height='24'%20viewBox='0%200%2024%2024'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cmask%20id='mask0_2714_2757'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='0'%20y='0'%20width='24'%20height='24'%3e%3crect%20width='24'%20height='24'%20fill='%23303131'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_2714_2757)'%3e%3cpath%20d='M12%2015C12.8333%2015%2013.5417%2014.7083%2014.125%2014.125C14.7083%2013.5417%2015%2012.8333%2015%2012C15%2011.1667%2014.7083%2010.4583%2014.125%209.875C13.5417%209.29167%2012.8333%209%2012%209C11.1667%209%2010.4583%209.29167%209.875%209.875C9.29167%2010.4583%209%2011.1667%209%2012C9%2012.8333%209.29167%2013.5417%209.875%2014.125C10.4583%2014.7083%2011.1667%2015%2012%2015ZM12%2022C10.6167%2022%209.31667%2021.7375%208.1%2021.2125C6.88333%2020.6875%205.825%2019.975%204.925%2019.075C4.025%2018.175%203.3125%2017.1167%202.7875%2015.9C2.2625%2014.6833%202%2013.3833%202%2012C2%2010.6167%202.2625%209.31667%202.7875%208.1C3.3125%206.88333%204.025%205.825%204.925%204.925C5.825%204.025%206.88333%203.3125%208.1%202.7875C9.31667%202.2625%2010.6167%202%2012%202C13.3833%202%2014.6833%202.2625%2015.9%202.7875C17.1167%203.3125%2018.175%204.025%2019.075%204.925C19.975%205.825%2020.6875%206.88333%2021.2125%208.1C21.7375%209.31667%2022%2010.6167%2022%2012C22%2013.3833%2021.7375%2014.6833%2021.2125%2015.9C20.6875%2017.1167%2019.975%2018.175%2019.075%2019.075C18.175%2019.975%2017.1167%2020.6875%2015.9%2021.2125C14.6833%2021.7375%2013.3833%2022%2012%2022ZM12%2020C14.2333%2020%2016.125%2019.225%2017.675%2017.675C19.225%2016.125%2020%2014.2333%2020%2012C20%209.76667%2019.225%207.875%2017.675%206.325C16.125%204.775%2014.2333%204%2012%204C9.76667%204%207.875%204.775%206.325%206.325C4.775%207.875%204%209.76667%204%2012C4%2014.2333%204.775%2016.125%206.325%2017.675C7.875%2019.225%209.76667%2020%2012%2020Z'%20fill='%23303131'/%3e%3c/g%3e%3c/svg%3e`})),ja,Ma=e((()=>{ja=`data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cmask%20id='mask0_2714_2741'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='0'%20y='0'%20width='32'%20height='32'%3e%3crect%20width='32'%20height='32'%20fill='%23D9D9D9'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_2714_2741)'%3e%3cpath%20d='M15.9998%2029.3334C14.1776%2029.3334%2012.4554%2028.9834%2010.8332%2028.2834C9.21095%2027.5834%207.79428%2026.6278%206.58317%2025.4167C5.37206%2024.2056%204.4165%2022.7889%203.7165%2021.1667C3.0165%2019.5445%202.6665%2017.8222%202.6665%2016C2.6665%2014.1556%203.02761%2012.4222%203.74984%2010.8C4.47206%209.1778%205.44984%207.76669%206.68317%206.56669C7.9165%205.36669%209.35539%204.41669%2010.9998%203.71669C12.6443%203.01669%2014.3998%202.66669%2016.2665%202.66669C18.0443%202.66669%2019.7221%202.97224%2021.2998%203.58335C22.8776%204.19446%2024.2609%205.03891%2025.4498%206.11669C26.6387%207.19446%2027.5832%208.47224%2028.2832%209.95002C28.9832%2011.4278%2029.3332%2013.0222%2029.3332%2014.7334C29.3332%2017.2889%2028.5554%2019.25%2026.9998%2020.6167C25.4443%2021.9834%2023.5554%2022.6667%2021.3332%2022.6667H18.8665C18.6665%2022.6667%2018.5276%2022.7222%2018.4498%2022.8334C18.3721%2022.9445%2018.3332%2023.0667%2018.3332%2023.2C18.3332%2023.4667%2018.4998%2023.85%2018.8332%2024.35C19.1665%2024.85%2019.3332%2025.4222%2019.3332%2026.0667C19.3332%2027.1778%2019.0276%2028%2018.4165%2028.5334C17.8054%2029.0667%2016.9998%2029.3334%2015.9998%2029.3334ZM8.6665%2017.3334C9.24428%2017.3334%209.72206%2017.1445%2010.0998%2016.7667C10.4776%2016.3889%2010.6665%2015.9111%2010.6665%2015.3334C10.6665%2014.7556%2010.4776%2014.2778%2010.0998%2013.9C9.72206%2013.5222%209.24428%2013.3334%208.6665%2013.3334C8.08873%2013.3334%207.61095%2013.5222%207.23317%2013.9C6.85539%2014.2778%206.6665%2014.7556%206.6665%2015.3334C6.6665%2015.9111%206.85539%2016.3889%207.23317%2016.7667C7.61095%2017.1445%208.08873%2017.3334%208.6665%2017.3334ZM12.6665%2012C13.2443%2012%2013.7221%2011.8111%2014.0998%2011.4334C14.4776%2011.0556%2014.6665%2010.5778%2014.6665%2010C14.6665%209.42224%2014.4776%208.94446%2014.0998%208.56669C13.7221%208.18891%2013.2443%208.00002%2012.6665%208.00002C12.0887%208.00002%2011.6109%208.18891%2011.2332%208.56669C10.8554%208.94446%2010.6665%209.42224%2010.6665%2010C10.6665%2010.5778%2010.8554%2011.0556%2011.2332%2011.4334C11.6109%2011.8111%2012.0887%2012%2012.6665%2012ZM19.3332%2012C19.9109%2012%2020.3887%2011.8111%2020.7665%2011.4334C21.1443%2011.0556%2021.3332%2010.5778%2021.3332%2010C21.3332%209.42224%2021.1443%208.94446%2020.7665%208.56669C20.3887%208.18891%2019.9109%208.00002%2019.3332%208.00002C18.7554%208.00002%2018.2776%208.18891%2017.8998%208.56669C17.5221%208.94446%2017.3332%209.42224%2017.3332%2010C17.3332%2010.5778%2017.5221%2011.0556%2017.8998%2011.4334C18.2776%2011.8111%2018.7554%2012%2019.3332%2012ZM23.3332%2017.3334C23.9109%2017.3334%2024.3887%2017.1445%2024.7665%2016.7667C25.1443%2016.3889%2025.3332%2015.9111%2025.3332%2015.3334C25.3332%2014.7556%2025.1443%2014.2778%2024.7665%2013.9C24.3887%2013.5222%2023.9109%2013.3334%2023.3332%2013.3334C22.7554%2013.3334%2022.2776%2013.5222%2021.8998%2013.9C21.5221%2014.2778%2021.3332%2014.7556%2021.3332%2015.3334C21.3332%2015.9111%2021.5221%2016.3889%2021.8998%2016.7667C22.2776%2017.1445%2022.7554%2017.3334%2023.3332%2017.3334ZM15.9998%2026.6667C16.1998%2026.6667%2016.3609%2026.6111%2016.4832%2026.5C16.6054%2026.3889%2016.6665%2026.2445%2016.6665%2026.0667C16.6665%2025.7556%2016.4998%2025.3889%2016.1665%2024.9667C15.8332%2024.5445%2015.6665%2023.9111%2015.6665%2023.0667C15.6665%2022.1334%2015.9887%2021.3889%2016.6332%2020.8334C17.2776%2020.2778%2018.0665%2020%2018.9998%2020H21.3332C22.7998%2020%2024.0554%2019.5722%2025.0998%2018.7167C26.1443%2017.8611%2026.6665%2016.5334%2026.6665%2014.7334C26.6665%2012.0445%2025.6387%209.80558%2023.5832%208.01669C21.5276%206.2278%2019.0887%205.33335%2016.2665%205.33335C13.2443%205.33335%2010.6665%206.36669%208.53317%208.43335C6.39984%2010.5%205.33317%2013.0222%205.33317%2016C5.33317%2018.9556%206.37206%2021.4722%208.44984%2023.55C10.5276%2025.6278%2013.0443%2026.6667%2015.9998%2026.6667Z'%20fill='%23DA1EBA'/%3e%3c/g%3e%3c/svg%3e`})),Na,Pa=e((()=>{Na=`data:image/svg+xml,%3csvg%20width='32'%20height='32'%20viewBox='0%200%2032%2032'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cmask%20id='mask0_2290_4591'%20style='mask-type:alpha'%20maskUnits='userSpaceOnUse'%20x='0'%20y='0'%20width='32'%20height='32'%3e%3crect%20width='32'%20height='32'%20fill='%231AE5BE'/%3e%3c/mask%3e%3cg%20mask='url(%23mask0_2290_4591)'%3e%3cpath%20d='M8.00016%2029.3334C7.26683%2029.3334%206.63905%2029.0722%206.11683%2028.55C5.59461%2028.0278%205.3335%2027.4%205.3335%2026.6667V24.0334C5.3335%2023.5889%205.4335%2023.1778%205.6335%2022.8C5.8335%2022.4222%206.10016%2022.1%206.4335%2021.8334C7.96683%2020.5889%209.11683%2019.3334%209.8835%2018.0667C10.6502%2016.8%2011.1891%2015.6667%2011.5002%2014.6667H9.3335C8.95572%2014.6667%208.63905%2014.5389%208.3835%2014.2834C8.12794%2014.0278%208.00016%2013.7111%208.00016%2013.3334C8.00016%2012.9556%208.12794%2012.6389%208.3835%2012.3834C8.63905%2012.1278%208.95572%2012%209.3335%2012H11.0002C10.6891%2011.5111%2010.4446%2010.9889%2010.2668%2010.4334C10.0891%209.8778%2010.0002%209.28891%2010.0002%208.66669C10.0002%207.00002%2010.5835%205.58335%2011.7502%204.41669C12.9168%203.25002%2014.3335%202.66669%2016.0002%202.66669C17.6668%202.66669%2019.0835%203.25002%2020.2502%204.41669C21.4168%205.58335%2022.0002%207.00002%2022.0002%208.66669C22.0002%209.28891%2021.9113%209.8778%2021.7335%2010.4334C21.5557%2010.9889%2021.3113%2011.5111%2021.0002%2012H22.6668C23.0446%2012%2023.3613%2012.1278%2023.6168%2012.3834C23.8724%2012.6389%2024.0002%2012.9556%2024.0002%2013.3334C24.0002%2013.7111%2023.8724%2014.0278%2023.6168%2014.2834C23.3613%2014.5389%2023.0446%2014.6667%2022.6668%2014.6667H20.5002C20.8113%2015.6667%2021.3502%2016.8%2022.1168%2018.0667C22.8835%2019.3334%2024.0335%2020.5889%2025.5668%2021.8334C25.9002%2022.1%2026.1668%2022.4222%2026.3668%2022.8C26.5668%2023.1778%2026.6668%2023.5889%2026.6668%2024.0334V26.6667C26.6668%2027.4%2026.4057%2028.0278%2025.8835%2028.55C25.3613%2029.0722%2024.7335%2029.3334%2024.0002%2029.3334H8.00016ZM8.00016%2026.6667H24.0002V24C21.9557%2022.4%2020.4779%2020.75%2019.5668%2019.05C18.6557%2017.35%2018.0446%2015.8889%2017.7335%2014.6667H14.2668C13.9557%2015.8889%2013.3446%2017.35%2012.4335%2019.05C11.5224%2020.75%2010.0446%2022.4%208.00016%2024V26.6667ZM16.0002%2012C16.9335%2012%2017.7224%2011.6778%2018.3668%2011.0334C19.0113%2010.3889%2019.3335%209.60002%2019.3335%208.66669C19.3335%207.73335%2019.0113%206.94446%2018.3668%206.30002C17.7224%205.65558%2016.9335%205.33335%2016.0002%205.33335C15.0668%205.33335%2014.2779%205.65558%2013.6335%206.30002C12.9891%206.94446%2012.6668%207.73335%2012.6668%208.66669C12.6668%209.60002%2012.9891%2010.3889%2013.6335%2011.0334C14.2779%2011.6778%2015.0668%2012%2016.0002%2012Z'%20fill='%231AE5BE'/%3e%3c/g%3e%3c/svg%3e`})),Fa,Ia=e((()=>{Fa=`data:image/svg+xml,%3csvg%20width='36'%20height='60'%20viewBox='0%200%2036%2060'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M5.164%2059.2224L20.656%2054.0584L15.492%2038.5664L0%2043.7304L5.164%2059.2224ZM34.328%200.8944L32.539%200L8.539%2048L10.328%2048.8944L12.117%2049.7888L36.117%201.7888L34.328%200.8944Z'%20fill='%23F0EA6E'/%3e%3c/svg%3e`})),La,Ra=e((()=>{La=`data:image/svg+xml,%3csvg%20width='27'%20height='56'%20viewBox='0%200%2027%2056'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cline%20x1='22.3154'%20y1='1.32435'%20x2='3.7745'%20y2='54.166'%20stroke='%23F0EA6E'%20stroke-width='8'/%3e%3c/svg%3e`})),za,Ba=e((()=>{za=`data:image/svg+xml,%3csvg%20width='50'%20height='18'%20viewBox='0%200%2050%2018'%20fill='none'%20xmlns='http://www.w3.org/2000/svg'%3e%3cpath%20d='M49.6603%208.66028L41%202.28095e-05L32.3397%208.66028L41%2017.3205L49.6603%208.66028ZM0%208.66028L0%2010.1603L41%2010.1603V8.66028V7.16028L0%207.16028L0%208.66028Z'%20fill='%23F0EA6E'/%3e%3c/svg%3e`})),H,Va=e((()=>{H=`/projekte/Memory/assets/setting-picture-DdZ2_ims.svg`})),U,Ha=e((()=>{U=`/projekte/Memory/assets/theme-visiual-food-C1H02x1B.svg`})),W,Ua=e((()=>{W=`/projekte/Memory/assets/setting-picture-OLOdpPzy.svg`})),Wa,Ga=e((()=>{Wa=`/projekte/Memory/assets/small%20button-k70u0-se.svg`})),Ka,qa=e((()=>{Ka=`<main class="settings-screen" aria-labelledby="settings-title">
  <div class="settings-screen__canvas">
    <section class="settings-panel">
      <h1 id="settings-title" class="settings-panel__title">Settings</h1>
      {{THEME_GROUP_MARKUP}} {{PLAYER_GROUP_MARKUP}} {{BOARD_SIZE_GROUP_MARKUP}}
    </section>

    <aside class="settings-preview">
      <img
        class="settings-preview__image"
        src="{{PREVIEW_IMAGE_SRC}}"
        data-preview-default="{{PREVIEW_DEFAULT_SRC}}"
        data-preview-code-vibes="{{PREVIEW_CODE_VIBES_SRC}}"
        data-preview-foods="{{PREVIEW_FOODS_SRC}}"
        data-preview-gaming="{{PREVIEW_GAMING_SRC}}"
        alt="Game preview"
      />
    </aside>

    <section class="settings-footer">{{FOOTER_SUMMARY_MARKUP}}</section>
  </div>
</main>
`})),G,Ja=e((()=>{G=`<!-- Reusable settings fragments -->
<template id="settings-group">
  <section class="settings-group">
    <h2 class="settings-group__title">
      <img src="{{GROUP_ICON_SRC}}" alt="" aria-hidden="true" />
      <span>{{GROUP_TITLE}}</span>
    </h2>
    <ul class="settings-group__options">{{OPTIONS_MARKUP}}</ul>
  </section>
</template>

<template id="settings-option-button">
  <li class="settings-option-item">
    <button
      class="settings-option{{SELECTED_CLASS}}"
      type="button"
      data-group="{{OPTION_GROUP}}"
      data-value="{{OPTION_VALUE}}"{{PREVIEW_THEME_ATTRIBUTE}}
    >
      <img
        class="settings-option__marker"
        src="{{MARKER_ICON_SRC}}"
        data-active-icon="{{MARKER_ACTIVE_ICON_SRC}}"
        data-inactive-icon="{{MARKER_INACTIVE_ICON_SRC}}"
        alt=""
        aria-hidden="true"
      />
      <span class="settings-option__label">{{OPTION_LABEL}}</span>
      <img
        class="settings-option__line{{VISIBLE_LINE_CLASS}}"
        src="{{SELECTED_LINE_ICON_SRC}}"
        alt=""
        aria-hidden="true"
      />
    </button>
  </li>
</template>

<template id="settings-footer-summary">
  <div class="settings-footer__summary" aria-live="polite">
    <div class="settings-footer__fields">
      {{FOOTER_FIELDS_MARKUP}}
    </div>
    {{START_BUTTON_MARKUP}}
  </div>
</template>

<template id="settings-footer-item">
  <div class="settings-footer__item{{SELECTED_CLASS}}" data-summary-group="{{SUMMARY_GROUP}}">
    <span class="settings-footer__text" data-summary-text="{{SUMMARY_GROUP}}">{{SUMMARY_TEXT}}</span>
    {{SEPARATOR_MARKUP}}
  </div>
</template>

<template id="settings-footer-separator">
  <img
    class="settings-footer__separator"
    src="{{SEPARATOR_LINE_SRC}}"
    data-separator-inactive="{{SEPARATOR_LINE_SRC}}"
    data-separator-active="{{SEPARATOR_ACTIVE_SRC}}"
    alt=""
    aria-hidden="true"
  />
</template>

<template id="settings-start-button">
  <button
    id="start-game-button"
    class="settings-start-button{{READY_CLASS}}"
    type="button"
    aria-label="Start game"{{DISABLED_ATTRIBUTE}}
  >
    <img
      class="settings-start-button__image"
      src="{{START_BUTTON_IMAGE_SRC}}"
      alt=""
      aria-hidden="true"
    />
  </button>
</template>
`}));function Ya(e){let t=e.theme!==null&&e.player!==null&&e.boardSize!==null,n={"code-vibes":H,foods:U,gaming:W},r=e.theme?n[e.theme]:H;return h(Ka,{BOARD_SIZE_GROUP_MARKUP:K(`Board size`,Da,Qa(e.boardSize)),FOOTER_SUMMARY_MARKUP:$a(e,t),PLAYER_GROUP_MARKUP:K(`Choose player`,Na,Za(e.player)),PREVIEW_CODE_VIBES_SRC:H,PREVIEW_DEFAULT_SRC:H,PREVIEW_FOODS_SRC:U,PREVIEW_GAMING_SRC:W,PREVIEW_IMAGE_SRC:r,THEME_GROUP_MARKUP:K(`Game themes`,ja,Xa(e.theme))})}function K(e,t,n){return h(Y,{GROUP_ICON_SRC:t,GROUP_TITLE:e,OPTIONS_MARKUP:n})}function Xa(e){return c.map(t=>q(`theme`,t.value,t.label,e===t.value)).join(``)}function Za(e){return l.map(t=>q(`player`,t.value,t.label,e===t.value)).join(``)}function Qa(e){return u.map(t=>q(`boardSize`,t.value,t.label,e===t.value)).join(``)}function q(e,t,n,r){let i=e===`theme`?` data-preview-theme="${t}"`:``;return h(oo,{MARKER_ACTIVE_ICON_SRC:V,MARKER_ICON_SRC:r?V:B,MARKER_INACTIVE_ICON_SRC:B,OPTION_GROUP:e,OPTION_LABEL:n,OPTION_VALUE:t,PREVIEW_THEME_ATTRIBUTE:i,SELECTED_CLASS:r?` is-selected`:``,SELECTED_LINE_ICON_SRC:za,VISIBLE_LINE_CLASS:r?` is-visible`:``})}function $a(e,t){return h(so,{FOOTER_FIELDS_MARKUP:eo(e),START_BUTTON_MARKUP:ao(t)})}function eo(e){return[J(`theme`,no(e.theme),e.theme!==null,!0),J(`player`,ro(e.player),e.player!==null,!0),J(`boardSize`,io(e.boardSize),e.boardSize!==null,!1)].join(``)}function J(e,t,n,r){return h(co,{SELECTED_CLASS:n?` is-selected`:``,SEPARATOR_MARKUP:r?to():``,SUMMARY_GROUP:e,SUMMARY_TEXT:t})}function to(){return h(lo,{SEPARATOR_ACTIVE_SRC:Fa,SEPARATOR_LINE_SRC:La})}function no(e){return e?`Game theme`:`Theme`}function ro(e){return e?e===`orange`?`Orange Player`:`Blue Player`:`Player`}function io(e){return e?`Board-${e} Cards`:`Board size`}function ao(e){return h(uo,{DISABLED_ATTRIBUTE:e?``:` disabled`,READY_CLASS:e?` is-ready`:``,START_BUTTON_IMAGE_SRC:Wa})}var Y,oo,so,co,lo,uo,fo=e((()=>{f(),_(),Oa(),ka(),Aa(),Ma(),Pa(),Ia(),Ra(),Ba(),Va(),Ha(),Ua(),Ga(),qa(),Ja(),Y=g(G,`settings-group`),oo=g(G,`settings-option-button`),so=g(G,`settings-footer-summary`),co=g(G,`settings-footer-item`),lo=g(G,`settings-footer-separator`),uo=g(G,`settings-start-button`)}));function po(e){e.innerHTML=Ya(r()),mo(e),So(e),Wo(e),X(e,r().theme)}function mo(e){e.querySelectorAll(Z).forEach(t=>{t.addEventListener(`click`,()=>{ho(e,t.dataset.group,t.dataset.value)})})}function ho(e,t,n){!t||!n||(go(t,n),xo(e,r()))}function go(e,t){let n=_o(e);n&&n(t)}function _o(e){return e===`theme`?vo:e===`player`?yo:e===`boardSize`?bo:null}function vo(e){ee(e)&&i(e)}function yo(e){te(e)&&a(e)}function bo(e){ne(e)&&o(e)}function xo(e,t){To(e,t),jo(e,t),Uo(e),X(e,t.theme)}function So(e){e.querySelectorAll(Ko).forEach(t=>{Co(e,t)})}function Co(e,t){let n=()=>wo(e,t.dataset.previewTheme),i=()=>X(e,r().theme);t.addEventListener(`mouseenter`,n),t.addEventListener(`mouseleave`,i),t.addEventListener(`focus`,n),t.addEventListener(`blur`,i)}function wo(e,t){!t||!ee(t)||X(e,t)}function X(e,t){let n=e.querySelector(Xo);if(!n)return;let r;r=t===`foods`?n.dataset.previewFoods:t===`gaming`?n.dataset.previewGaming:n.dataset.previewCodeVibes||n.dataset.previewDefault,r&&(n.src=r)}function To(e,t){e.querySelectorAll(Z).forEach(e=>{Eo(e,t)})}function Eo(e,t){let n=ko(t,e.dataset.group,e.dataset.value);e.classList.toggle(`is-selected`,n),Do(e,n),Oo(e,n)}function Do(e,t){e.querySelector(qo)?.classList.toggle(`is-visible`,t)}function Oo(e,t){let n=e.querySelector(Jo);if(!n)return;let r=t?n.dataset.activeIcon:n.dataset.inactiveIcon;r&&(n.src=r)}function ko(e,t,n){return!t||!n?!1:Ao(e,t)===n}function Ao(e,t){return t===`theme`?e.theme:t===`player`?e.player:t===`boardSize`?e.boardSize:null}function jo(e,t){Mo(t).forEach(([t,n,r])=>{No(e,t,n,r)})}function Mo(e){return[[`theme`,e.theme!==null,Bo(e.theme)],[`player`,e.player!==null,Vo(e.player)],[`boardSize`,e.boardSize!==null,Ho(e.boardSize)]]}function No(e,t,n,r){let i=e.querySelector(`[data-summary-group="${t}"]`);if(!i)return;let a=Po(i,n);Fo(i,n),Ro(n,a,Lo(i,t,r))&&zo(i)}function Po(e,t){let n=e.classList.contains(`is-selected`);return e.classList.toggle(`is-selected`,t),n}function Fo(e,t){let n=e.querySelector(Yo),r=Io(n,t);n&&r&&(n.src=r)}function Io(e,t){if(e)return t?e.dataset.separatorActive:e.dataset.separatorInactive}function Lo(e,t,n){let r=e.querySelector(`[data-summary-text="${t}"]`);return!r||r.textContent===n?!1:(r.textContent=n,!0)}function Ro(e,t,n){return e&&!t||n}function zo(e){e.classList.remove($),window.requestAnimationFrame(()=>{e.classList.add($),window.setTimeout(()=>{e.classList.remove($)},240)})}function Bo(e){return e?`Game theme`:`Theme`}function Vo(e){return e?e===`orange`?`Orange Player`:`Blue Player`:`Player`}function Ho(e){return e?`Board-${e} Cards`:`Board size`}function Uo(e){let t=e.querySelector(Q);if(!t)return;let n=s();t.classList.toggle(`is-ready`,n),t.disabled=!n}function Wo(e){let t=e.querySelector(Q);t&&t.addEventListener(`click`,Go)}function Go(){s()&&(oe(),window.location.hash=`#game`)}var Z,Ko,qo,Jo,Yo,Xo,Q,$,Zo=e((()=>{f(),m(),fo(),Z=`.settings-option`,Ko=`.settings-option[data-group="theme"]`,qo=`.settings-option__line`,Jo=`.settings-option__marker`,Yo=`.settings-footer__separator`,Xo=`.settings-preview__image`,Q=`#start-game-button`,$=`is-refreshing`}));function Qo(e){$o(e),window.addEventListener(`hashchange`,()=>{$o(e)})}function $o(e){let t=is[ns()];t(e)}function es(e){if(!s()){window.location.hash=`#settings`;return}sr(e)}function ts(e){if(!s()){window.location.hash=`#settings`;return}if(!ae()){window.location.hash=`#game`;return}aa(e)}function ns(){return rs[window.location.hash.toLowerCase()]??`home`}var rs,is,as=e((()=>{f(),m(),Ur(),pa(),Ea(),Zo(),rs={"#game":`game`,"#game-over":`game-over`,"#home":`home`,"#settings":`settings`},is={game:es,"game-over":ts,home:Sa,settings:po}}));t((()=>{n(),as();function e(){let e=document.getElementById(`app`);e&&Qo(e)}e()}))();