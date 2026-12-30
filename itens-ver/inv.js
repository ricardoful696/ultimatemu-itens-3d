// item dentro do quadradinho da bolsa (?inv=1): fundo transparente e parado; a pagina de fora manda o angulo
if(/[?&]inv=1/.test(location.search)){const s=document.createElement('style');s.textContent='html,body{background:none!important}canvas{pointer-events:none;cursor:default!important}';document.head.append(s)}
