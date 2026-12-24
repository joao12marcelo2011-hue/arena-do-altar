# Arena do Altar — Vestibular Bíblico 2027 (Levítico & Malaquias)

Plataforma educacional **100% offline-first (PWA)** construída como evolução do molde *Arena Eliseu*, dedicada ao **Manual do Vestibular Bíblico — 25º Congresso de Adolescentes IEADPE · COUADEPE** sobre os livros de **Levítico e Malaquias**.

- **Identidade visual:** Tema escuro **Safira & Ouro** (`#0B1324` / `#121E36` / `#D4AF37` / `#F0C95A` / `#F4F6FA`) + Tema claro **Pergaminho Claro** com títulos em azul sacerdotal (`#14233F`) e detalhes dourados (`#A88318`).
- **Armazenamento local:** `localStorage` isolado sob a chave `arena_do_altar_v1` (não interfere na Arena Eliseu).
- **Modo nuvem:** `CLOUD_ENABLED = false` em `js/cloud-config.js` — funciona sem login, sem servidor e sem internet após o primeiro acesso.

## Estrutura do Projeto

```text
arena-do-altar/
├── index.html                 # Estrutura SPA (6 abas), SEO, OG, CSP e modais
├── manifest.webmanifest       # Manifesto PWA instalável
├── sw.js                      # Service Worker v1.0 (cache offline seguro)
├── icon.svg                   # Emblema vetorial (altar dourado + chama)
├── robots.txt                 # Diretrizes de indexação
├── sitemap.xml                # Sitemap XML
├── README.md                  # Este guia
├── assets/
│   ├── icon-192.png
│   ├── icon-512.png
│   ├── apple-touch-icon.png
│   └── og-image.png
├── css/
│   ├── estilo.css             # Design System Safira & Ouro + Pergaminho Claro + print
│   └── midia.css              # Estilos do leitor de estudos e TTS em voz alta
├── data/
│   └── midia-altar.json       # Textos estruturados das Lições 01–04 (pronto para TTS/áudio)
└── js/
    ├── utils.js               # Helpers (escapeHtml, normalização, Levenshtein, áudio, share)
    ├── dados-altar.js         # Dados editoriais (Timeline, Diagrama do Altar, Tipologia, Autores, Glossário, Alertas)
    ├── questoes.js            # 4 Lições, 68 questões estilo banca, 24 respostas curtas, 28 flashcards, jogos
    ├── data.js                # Registro unificado de metadados e validação
    ├── storage.js             # Persistência local (arena_do_altar_v1), sanitização e backup JSON
    ├── cloud-config.js        # Flag CLOUD_ENABLED = false (pronto para Supabase futuro)
    ├── auth-db.js             # Camada local de perfil e status (sem erros de rede)
    ├── app.js                 # Controlador principal da plataforma
    └── midia.js               # Biblioteca de textos das 4 lições com leitura guiada (TTS pt-BR)
```

## Como Publicar no GitHub Pages (Mobile ou PC)

1. Crie o repositório público **`arena-do-altar`** em `github.com/joao12marcelo2011-hue`.
2. **Atenção ao enviar as pastas:** extraia o `.zip` e envie os arquivos **diretamente na raiz do repositório**, mantendo `css/estilo.css`, `js/app.js`, `data/midia-altar.json` e `assets/...` — **evite** criar pastas duplicadas como `js/js/` ou `arena-do-altar/arena-do-altar/`.
3. Em **Settings → Pages → Source**, escolha **Deploy from a branch** → branch **`main`** → pasta **`/ (root)`** → **Save**.
4. Aguarde 1–2 minutos e acesse:
   `https://joao12marcelo2011-hue.github.io/arena-do-altar/`
5. Para testar atualizações no celular, use **Plano → Diagnóstico do App → Forçar atualização**.

## Nota sobre Conteúdo e Alertas de Banca

Todo o conteúdo segue fielmente a apostila oficial (**25º Congresso de Adolescentes IEADPE · COUADEPE**) e separa claramente:
- **Texto da apostila** (para questões literais sobre a lição)
- **⚠️ Alerta de apostila** (erros de digitação, divergências internas ou referências omitidas na própria apostila)
- **🔎 Fora da apostila** (conferências com conhecimento bíblico geral, como `Fp 3.17` vs `Cl 3.17`, `At 10.45` vs `At 10.25`, `Am 4.15` inexistente e `Vulgata` traduzida do hebraico)

## Data da Prova

Como a apostila oficial de Levítico & Malaquias não informa uma data/local fixos, o contador no topo é **personalizável** em **Plano → Preferências → Data da prova**.
