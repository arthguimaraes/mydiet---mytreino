<div align="center">

# 🥗 MyDiet &nbsp;·&nbsp; 🏋️ MyTreino

**Two mobile web apps that work as one: a meal-plan tracker and a smart gym log, sharing the same data on your phone.**

![MyDiet](https://img.shields.io/badge/MyDiet-v4.8.0-7c5cff?style=for-the-badge)
![MyTreino](https://img.shields.io/badge/MyTreino-v3.8.0-ffc400?style=for-the-badge&labelColor=111111)
![PWA](https://img.shields.io/badge/PWA-installable-2ea44f?style=for-the-badge)
![Offline](https://img.shields.io/badge/works-offline-0a7cff?style=for-the-badge)
![No backend](https://img.shields.io/badge/backend-none-555?style=for-the-badge)

[🇺🇸 English](#-english) &nbsp;•&nbsp; [🇧🇷 Português](#-português)

<img src="docs/screens/mydiet-hoje.png" width="19%" alt="MyDiet – today"/>
<img src="docs/screens/mytreino-hoje.png" width="19%" alt="MyTreino – today"/>
<img src="docs/screens/mytreino-academia.png" width="19%" alt="MyTreino – gym mode"/>
<img src="docs/screens/mytreino-carga.png" width="19%" alt="MyTreino – load tab"/>
<img src="docs/screens/mytreino-volume.png" width="19%" alt="MyTreino – weekly volume"/>

</div>

---

## 🇺🇸 English

### ✨ What it is

| App | What it does | URL on your site |
|---|---|---|
| **🥗 MyDiet** | Follows a nutritionist's meal plan day by day: meals, swaps, macros, water, weight and calorie balance. | `/` |
| **🏋️ MyTreino** | Runs your workout sheets in the gym, with timers and automatic progression, then sends the session to MyDiet. | `/treino.html` |

Both are single self-contained HTML files with no server and no account. They live on the **same domain**, so they share `localStorage`. A workout finished in MyTreino shows up in MyDiet's day by itself, including the calories, cardio and water.

### 🏋️ MyTreino — features

**⭐ Core (most important first)**

1. **Live workout with gym mode.** Each set is pre-filled with load and reps. Tap a set to complete it and the rest timer starts on its own, with a sound and a vibration at the end. Gym mode is a full-screen view, one exercise at a time.
2. **Smart load progression (double progression).** After every session the app decides, per exercise, whether to **increase, keep or reduce** the load, and explains why. The next session comes pre-filled with the new load and rep targets. The rules are based on research (ACSM 2009, Helms 2018, Refalo 2023/24, Robinson 2024, Plotkin 2022, Nuzzo 2024):
   - **Increase** when you hit the top of the rep range in every set, by up to ~5%.
   - **Light load:** ~3% per rep above the range, capped at 10%.
   - **Big jumps** on machines with coarse weight stacks: you need extra reps first.
   - **Reduce** 5–10% only after two sessions in a row below the range.
   - An effort of **"limit"** on a compound exercise holds the load for one session.
3. **Load tab.** A clear view of what goes up, stays or goes down, per sheet (A1/B1/C1/A2/B2/C2), with explanations and one-tap "apply".
4. **MyDiet integration.** Marks "trained today" with the workout group and the minutes. Also sends cardio and water. Reads your latest body weight for calorie estimates.
5. **Workout sheets.** Six fixed days (Mon–Sat), editable: sets, rep range, load, per side, rest, technique (drop set…), notes, warm-up items. You can add, remove, reorder and duplicate.

**🔧 Secondary**

- **Load steps per exercise.** Mark several steps for plates (1, 2, 2.5, 5…), or one step for machine stacks.
- **Partial reps** at the end of the last set. They count as "limit" effort, not as full reps.
- **Cardio.** Treadmill (fill any 2 of speed, time and distance), bike, elliptical and stair climber, during a workout or as a cardio-only day.
- **Water reminder during the workout.** About 600 ml spread over 5 sips, every 10 minutes, with its own sound.
- **Rest overtime.** The timer counts below zero, beeps again at −15 s and every 10 s after, and the session summary shows the total extra time.
- **Weekly volume per muscle.** An interactive body map, plus an 8-week chart against the 10–20 sets reference.
- **History and records.** Charts, estimated 1RM, streaks, medals and a calendar.
- **Body tab.** Measurements and progress photos with a before/after slider (stored in IndexedDB).
- **Profiles.** Arthur or Ana, each with separate sheets and storage, following the profile chosen in MyDiet.
- **Safety nets:**
  - an idle workout (1h30 with no interaction) is cancelled;
  - sessions are capped at 90 min;
  - deleting a workout has an undo button.
- **Sheet report.** A `.txt` or Excel `.csv` file with every change compared with the original sheets.
- **Looks:**
  - black and yellow "sport" theme, light and dark;
  - an animated check when a set is done;
  - animated machine icons;
  - LED or flip timer styles;
  - an optional "color of the day";
  - swipe between tabs.
- **Version and changelog** in Settings.

### 🥗 MyDiet — highlights

- **Today screen.** Daily meals from the plan, food swaps by group, "ate it" checks, and calories and protein against your targets.
- **Calorie balance.** Spending from your baseline metabolism, training and cardio, compared with what you ate.
- **Water and creatine.** Logged day by day.
- **History, weight chart and BMI**, plus an editable food database.
- **Profiles** for different people on the same phone.

### 🚀 Install & use

**Option A: Netlify from GitHub (recommended)**
1. On Netlify, choose **Add new site → Import an existing project → GitHub**, then select this repository.
2. Leave the build command empty and set the publish directory to `/` (the root).
3. Deploy. Every `git push` publishes a new version.

**Option B: drag and drop**
- In your Netlify site, open **Deploys** and upload **all files from the repository root**. There are no folders to upload, because the `docs/` folder is only for this README.

**On your phone**
1. Open `https://your-site.netlify.app/` in Chrome, then tap **⋮ → Install app**. That's MyDiet.
2. Open `https://your-site.netlify.app/treino.html` and install it too. That's MyTreino, with its own icon.

**Run locally**
```bash
python3 -m http.server 8000
# MyDiet:   http://localhost:8000/
# MyTreino: http://localhost:8000/treino.html
```

> 💾 **Your data stays on your phone** (browser `localStorage` and IndexedDB), tied to the site's domain. Changing files or URLs doesn't erase it, but clearing the browser data does. Use **Settings → Export backup** regularly.

### 🗂️ Files

| File | What it is |
|---|---|
| `index.html` | MyDiet (the whole app) |
| `treino.html` | MyTreino (the whole app) |
| `manifest.webmanifest` / `treino.webmanifest` | install info for each app |
| `sw.js` | service worker (offline cache, notifications) |
| `_headers` | Netlify cache rules, so the apps always load the latest version |
| `icon-*.png`, `treino-*.png`, `agua.png`, `comi.png` | icons and shortcuts |

> ⚠️ Calorie and training numbers are estimates. Talk to your nutritionist and coach before changing your plan.

---

## 🇧🇷 Português

### ✨ O que é

| App | O que faz | Endereço no seu site |
|---|---|---|
| **🥗 MyDiet** | Acompanha o plano alimentar do nutricionista dia a dia: refeições, trocas, macros, água, peso e saldo de calorias. | `/` |
| **🏋️ MyTreino** | Leva as fichas de treino para a academia, com timer e progressão automática, e manda o treino para o MyDiet. | `/treino.html` |

Os dois são arquivos HTML únicos, sem servidor e sem cadastro. Ficam no **mesmo domínio** e por isso compartilham o `localStorage`. O treino finalizado no MyTreino aparece sozinho no dia do MyDiet, com as calorias, o cardio e a água.

### 🏋️ MyTreino — funcionalidades

**⭐ Principais (da mais importante para a menor)**

1. **Treino ao vivo com modo academia.** Cada série já vem com a carga e as reps. Toque na série para concluir e o descanso começa sozinho, com som e vibração no fim. O modo academia é uma tela cheia, um exercício por vez.
2. **Progressão de carga inteligente (dupla progressão).** Depois de cada treino, o app decide, por exercício, se você deve **subir, manter ou baixar** a carga, e explica o porquê. O próximo treino já vem com a carga e as metas de reps novas. As regras são baseadas na ciência (ACSM 2009, Helms 2018, Refalo 2023/24, Robinson 2024, Plotkin 2022, Nuzzo 2024):
   - **Subir** quando você bate o topo da faixa de reps em todas as séries, em até ~5%.
   - **Carga leve:** ~3% por rep acima da faixa, até 10%.
   - **Salto grande** em máquinas com placas pesadas: o app pede reps a mais antes.
   - **Baixar** 5–10% só depois de 2 treinos seguidos abaixo da faixa.
   - Esforço **"limite"** num exercício composto segura a carga por 1 treino.
3. **Aba Carga.** Mostra com clareza o que sobe, mantém ou baixa em cada ficha (A1/B1/C1/A2/B2/C2), com a explicação e um botão de "aplicar".
4. **Integração com o MyDiet.** Marca "treinei hoje" com o grupo do treino e os minutos. Envia também o cardio e a água, e lê o seu peso mais recente para o cálculo de calorias.
5. **Fichas.** Seis dias fixos (seg–sáb), editáveis: séries, faixa de reps, carga, por lado, descanso, técnica (dropset…), observações e aquecimento. Dá para adicionar, remover, reordenar e duplicar.

**🔧 Secundárias**

- **Degraus de carga por exercício.** Marque vários para anilhas (1, 2, 2,5, 5…) ou um só para máquinas de placas.
- **Repetições parciais** no fim da última série. Contam como esforço "limite", não como reps completas.
- **Cardio.** Esteira (preencha 2 entre velocidade, tempo e distância), bike, elíptico e escada, dentro do treino ou num dia só de cardio.
- **Lembrete de água no treino.** Cerca de 600 ml em 5 goles, a cada 10 minutos, com um som próprio.
- **Tempo extra de descanso.** O timer conta negativo, apita de novo aos −15 s e depois a cada 10 s, e o resumo do treino mostra o total perdido.
- **Volume semanal por músculo.** Um boneco clicável e um gráfico de 8 semanas comparando com a referência de 10–20 séries.
- **Histórico e recordes.** Gráficos, 1RM estimado, sequência de treinos, medalhas e calendário.
- **Aba Corpo.** Medidas e fotos de evolução com comparação antes/depois (guardadas no IndexedDB).
- **Perfis.** Arthur ou Ana, cada um com fichas e armazenamento separados, seguindo o perfil escolhido no MyDiet.
- **Proteções:**
  - treino parado por 1h30 sem nenhuma interação é cancelado;
  - nenhum treino passa de 90 min;
  - apagar um treino tem botão de desfazer.
- **Relatório das fichas.** Arquivo `.txt` ou Excel `.csv` com todas as mudanças em relação às fichas originais.
- **Visual:**
  - tema esporte preto e amarelo, claro e escuro;
  - check animado ao concluir uma série;
  - ícones das máquinas animados;
  - timer em estilo LED ou flip;
  - "cor do dia" opcional;
  - troca de aba arrastando para o lado.
- **Versão e novidades** nas Configurações.

### 🥗 MyDiet — destaques

- **Tela Hoje.** As refeições do plano no dia, trocas de alimento por grupo, o check "Comi", e as calorias e a proteína comparadas com as metas.
- **Saldo de calorias.** Gasto pelo metabolismo basal, pelo treino e pelo cardio, comparado com o que você comeu.
- **Água e creatina.** Registradas dia a dia.
- **Histórico, gráfico de peso e IMC**, além de um banco de alimentos editável.
- **Perfis** para pessoas diferentes no mesmo celular.

### 🚀 Como instalar e usar

**Opção A: Netlify pelo GitHub (recomendado)**
1. No Netlify, escolha **Add new site → Import an existing project → GitHub** e selecione este repositório.
2. Deixe o comando de build vazio e use `/` (a raiz) como pasta de publicação.
3. Faça o deploy. A cada `git push`, uma versão nova é publicada.

**Opção B: arrastar os arquivos**
- No seu site do Netlify, abra **Deploys** e envie **todos os arquivos da raiz** do repositório. Não há pastas para enviar, porque a pasta `docs/` serve só para este README.

**No celular**
1. Abra `https://seu-site.netlify.app/` no Chrome e toque em **⋮ → Instalar app**. Esse é o MyDiet.
2. Abra `https://seu-site.netlify.app/treino.html` e instale também. Esse é o MyTreino, com ícone próprio.

**Rodar no computador**
```bash
python3 -m http.server 8000
# MyDiet:   http://localhost:8000/
# MyTreino: http://localhost:8000/treino.html
```

> 💾 **Seus dados ficam no celular** (`localStorage` e IndexedDB do navegador), ligados ao domínio do site. Trocar arquivos ou endereços não apaga nada, mas limpar os dados do navegador apaga. Use **Configurações → Exportar backup** com frequência.

### 🗂️ Arquivos

| Arquivo | O que é |
|---|---|
| `index.html` | MyDiet (o app inteiro) |
| `treino.html` | MyTreino (o app inteiro) |
| `manifest.webmanifest` / `treino.webmanifest` | dados de instalação de cada app |
| `sw.js` | service worker (cache offline e notificações) |
| `_headers` | regras de cache do Netlify, para os apps sempre abrirem a versão nova |
| `icon-*.png`, `treino-*.png`, `agua.png`, `comi.png` | ícones e atalhos |

> ⚠️ Os números de calorias e de treino são estimativas. Converse com seu nutricionista e com seu treinador antes de mudar o plano.

<div align="center">

Feito por **Arthur Guimarães** com a ajuda do Claude 🤖

</div>
