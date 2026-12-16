# Terras de Ferrugem

Jogo 3D de mundo aberto, visto de cima e inspirado em Kenshi. Você comanda um pequeno grupo de sobreviventes num deserto cheio de ferrugem, com uma vila murada, acampamentos de saqueadores e ruínas espalhadas pelo mapa. Roda direto no navegador, em computador ou celular, num único arquivo HTML, sem instalar nada.

## Recursos

- **Vila viva:** moradores com rotinas diárias (trabalho, bar, casa, dormir), diálogos que variam, lojistas, guardas que patrulham e um posto da guarda com celas.
- **Lojas e comércio:** armas, armaduras, mochilas, bar e pousada, com placas de símbolos e camas para alugar.
- **Energia e máquinas:** turbinas de vento, banco de baterias, perfuratriz, estufa e outras máquinas com interface própria. Um depósito da vila guarda os itens de maior valor.
- **Lei e crime:** roubar itens da vila marca o ladrão, e os guardas o derrubam e o prendem. Dá para pagar fiança ou esperar, e quem reincide pega pena maior. Os bonecos de treino são só da guarda: quem tentar usar apanha e é jogado para fora do quartel.
- **Combate estilo Kenshi:** bloqueio, esquiva, sangramento, ataduras, ferimentos em membros, nocaute e cicatrizes.
- **Seu grupo:** inventário por grade, equipamentos, habilidades de arma e de medicina, e recrutamento de gente nova. Segure o dedo num personagem para curar, carregar, ver o inventário ou atacar.
- **Mapa grande:** 500 × 500 m carregado aos poucos, com relevo, acampamentos, veios de minério e ruínas.
- **Jogo novo:** escolha entre quatro histórias de começo e personalize o personagem (nome, pele, corpo, altura, cabelo, barba, acessório e roupas) antes de entrar no mundo.
- **Caravanas:** de tempos em tempos um mercador com carroça sai de Areiaberta rumo a Pedralva (ou o contrário). Escolte-o de perto até o destino para receber moedas; se bandidos o derrubarem (há emboscadas no caminho), a carga fica caída para saquear. Também dá para assaltá-lo, por sua conta e risco.
- **Eventos aleatórios:** tempestade de areia (visão curta, vento forte, fome mais rápida fora das cidades), ataque noturno de saqueadores a uma das cidades (a guarda paga quem ajuda), feira com preços 15% menores nas lojas daquela cidade e febre do deserto (dormir numa cama cura).
- **Ruínas com história:** cada uma das seis ruínas tem um texto ao chegar perto, um guardião (chefe bandido, ninho de escorpiões ou matilha de chacais) e um Baú antigo com equipamento de qualidade alta, que abre uma única vez.
- **Novos inimigos:** escorpiões-do-deserto (o veneno causa sangramento), chacais em matilha e o Capataz Ferro-Velho, que acampa ao sul de Pedralva e rende recompensa do Capitão Rocha.
- **Sons novos:** alarme, baú, fanfarra da feira, buzina da caravana, uivo e vento forte na tempestade.
- **Interiores como no Kenshi:** prédio visto de fora é uma casca única; quem está dentro some da cena e não é animado.
- **Câmera alta:** com zoom bem aberto a sombra do sol desliga e a névoa corta mais perto.
- **Placas:** presas na fachada, no alto da parede ao lado da porta; somem junto com a parede na visão do térreo.
- **Pedras otimizadas:** morro da mina com poucas pedras enormes (menos camadas empilhadas); com zoom aberto as texturas de detalhe desligam.
- **Vento:** ruído grave de 14 s sem emenda, com rajadas lentas (antes era um chiado de 1 s em laço).
- **Tela inicial:** câmera baixa ao entardecer, logo grande, menu em texto simples, barras de cinema, poeira e música própria (gerada com o Jazzerator, Apache 2.0) em laço.
- **Inclinar a câmera:** botões ⤒ ⤓, PageUp/PageDown, dois dedos juntos para cima/baixo no toque (e botão direito arrastando no mouse).
- **Interface no estilo da tela inicial:** painéis escuros com filete de cobre, botões em texto espaçado e destaque em degradê de cobre.
- **Música:** volume próprio em Configurações · Som (100%, 70%, 40%, mudo); tela inicial, fundo calmo (duas faixas que se alternam) e batalha (entra assim que um inimigo mira num personagem seu, ou o contrário, sem esperar golpe; sai 9 s depois do último contato); tudo em tempo real, sem depender da velocidade do jogo. Faixas geradas com o Jazzerator.
- **Reforço:** guarda atacado por bicho ou bandido chama até 3 colegas por perto.
- **Desempenho automático:** se a qualidade já está no mínimo e o jogo ainda engasga, as texturas de areia e ferrugem se desligam sozinhas e voltam quando há folga.
- **Teste visual:** `THREE_PATH=/caminho/three.min.js node tests/visual-check.js` compara cenas-chave com as imagens de `tests/baseline` (use `--update` para regravar).
- **Qualidade dos itens:** armas e armaduras têm cinco graus (Comum, Boa, Fina, Excelente, Obra-prima), com borda colorida. Quanto melhor, maior o dano ou a proteção, mais raro e mais caro. As lojas sorteiam versões melhores a cada dia (a forja do Pedralva tem mais sorte), e bandidos fortes, como o chefe, carregam equipamento bom que dá para saquear.
- Pedralva reformulada: lojas recuadas da rua principal, 15 casas de moradores, mina com portão de aço embutido numa montanha e placas com suportes de chão.
- **Pedralva, a cidade mineradora:** fica longe, entre rochas, com muralha de pedra, torres e cúpulas, boca de mina em morro de rochas, com alpendre de tábuas, galpões, trilhos e veios dentro dos muros. Começa escondida: o grupo ouve falar dela no bar ou com o viajante da pousada (ou a avista de perto) e só então ela aparece no minimapa. Toque no ícone dela no minimapa e o grupo vai a pé; não há estrada nem paradas, e há acampamentos de bandidos perto do caminho. Tem guarda, cela e capitão próprios, forja, empório e pousada, com preços diferentes da vila (minério e armas pagam melhor; comida e curativo são mais caros).
- **Casas com estilos diferentes:** construções de barro com terraço e toldos, barracos de tábua e chapa, cúpulas e torres, numa vila murada.
- **Texturas feitas por código:** tijolo, madeira e telha em tudo o que é construção, areia acumulada e ferrugem no metal, também nas pessoas e feras. Dá para desligar em Configurações › Gráficos.
- **Salvamento automático** no navegador.

## Como jogar

Abra o `index.html` no navegador (ou o link do GitHub Pages). Funciona melhor com o celular na horizontal.

- **Selecionar:** toque num personagem ou arraste uma caixa de seleção.
- **Mover:** toque no chão.
- **Interagir:** toque num lugar, objeto ou pessoa. Segurar abre o menu de ações.
- **Desempenho:** em Ajuda › Desempenho dá para escolher qualidade gráfica, resolução, sombras, distância de visão e limite de FPS. Há também tela cheia na tela inicial.

## Tecnologia

HTML, CSS e JavaScript em um único arquivo, com [Three.js](https://threejs.org/) r128 carregado por CDN. Som gerado no próprio jogo com o núcleo do [Audiorective](https://www.npmjs.com/package/@audiorective/core), embutido no arquivo (licenças em `THIRD_PARTY_LICENSES.txt`). Câmera e controles próprios.
- Bichos mortos caem de lado; drops por espécie: carne crua (chacal), carne podre (escorpião, carniceiro) + couro.
- Interior das construções (móveis, lojistas, moradores) só aparece quando alguém do grupo está dentro.
- Portas de madeira nas construções: fechadas por fora (escondem o interior), abrem para dentro quando o grupo chega.
- Estilo Kenshi: névoa escura no vão das portas esconde o interior; lojas (armas, armaduras, mochilas, forja, empório) abrem de dia e trancam à noite, quando lojista + 2 guardas dormem nas camas. Invasor é percebido: guardas atacam, lojista foge gritando "Ladrão!"; passado o perigo, voltam à rotina.
- Quem está dentro de uma loja na hora de fechar sai e se abriga no bar ou na pousada até de manhã.
- Facções (Povo, Guarda, Saqueadores, Feras): neutro = só ataca segurando o toque (aba de opções); inimigo = toque duplo no mesmo alvo manda os selecionados atacarem. Agredir neutros derruba a reputação até virarem inimigos.
- Botão Reputação no topo: painel com a reputação de cada facção (salva no jogo).
- Mundo por semente: cada jogo novo gera outro mapa (maior, 660 m): cidade em lugar sorteado, minérios, acampamentos (mais perigosos quanto mais longe), ruínas e estradas. A semente fica salva; saves antigos usam o mapa clássico (semente 0).
- Acampamentos do miolo agora ficam a 100+ m da vila (mundos novos); NPCs que andam sem sair do lugar desistem da ordem; lojista fica atrás do balcão.
- Tela de semente na criação do jogo (história → personagem → semente → início): digite um número ou palavra, ou clique em Aleatória; semente 0 = mapa clássico.
- Gerar o mapa em tela cheia não sai mais dela (o jogo recarrega num quadro interno).
- NPCs com personalização do criador (cabelo, barba, acessório, porte, altura, cores) pré-definida e igual em qualquer semente.
- Guardas perseguem e prendem o personagem procurado; mostra recompensa da vila quando procurado e tempo de pena quando preso.
- Preso é curado e alimentado pelos guardas até a soltura.
- Portas das lojas trancadas à noite de verdade (ninguém passa); o jogador pode arrombar à força (exige muita força, faz barulho) ou usar gazua (item comprável + nova habilidade Gazua).
- Arrombar/gazua agora é pelo menu de segurar o toque na porta trancada (mostra a chance de cada opção).
- Save/load: preso continua preso na cela; prisão em andamento (guarda carregando) e procurado são restaurados.
- Segurar na porta da cela permite arrombar à força ou com gazua para libertar um personagem preso (vira fugitivo).
- Botão de ícone para alternar o movimento: andar, correr em grupo (todos no ritmo do mais lento) e correr sozinho (velocidade máxima de cada um, cresce com o Atletismo). Tecla R.
- Removido o botão Andar: auto / Térreo / 2º andar (a visão de andar é sempre automática).
- Inventário estilo Minecraft: cada item tem posição própria na mochila; arraste (dedo, segurando um instante, ou mouse) para mover ou trocar de lugar com outro item; a arrumação é salva.
- **Construção (tecla B / botão de martelo):** fogueira e saco de dormir, só fora de vilas/cidades ou dentro da sua casa; o saco de dormir cura bem menos que as camas (um pouco mais perto da fogueira).
- **Construção como habilidade:** saco de dormir virou item (fogueira é grátis); obras levam tempo e ficam mais rápidas com o nível de Construção; desmontar a cama da casa (segurar nela) dá 3 material de construção + 2 pano, e dá para montar de novo.
- **Fogueira:** desmontar não devolve nada (só o que estiver assando dentro); dá para assar carne crua (vira carne assada) e pegar de volta pelo menu.
- **Construção:** nova Cama improvisada (3 material + 2 pano, cura mais que o saco), construção no 2º andar da sua casa, e ícones que faltavam (gazua, saco, material, carne assada).
- **Acampamento:** quem dorme no saco/cama improvisada fica com a cabeça no travesseiro; construir e desmontar tem animação de marteladas com som.
- **Cura ao dormir mais lenta e por cama:** camas da vila curam de 0,8 a 1,5 hp/s conforme o aluguel (a da casa 1,2); saco 0,35 e cama improvisada 0,7, +0,2 perto de fogueira.
- **Cama improvisada construível** agora é igual à cama da vila/casa (mesmo modelo, cura 1,2/s).
- **Toldo e placa da entrada** das construções somem quando alguém entra (não tapam mais a vista de cima).
- **Aba Móveis na construção:** mesa e cadeira (3 e 1 material); a mesa e as cadeiras da casa do jogador podem ser desmontadas (devolvem material); cadeira construída serve para sentar.
- **Toque nos móveis:** área de toque própria por tipo (mesa, cadeira, fogueira, cama) para não confundir mesa com as cadeiras ao lado.
- **Cadeira junto da mesa:** agora dá para posicionar a cadeira encostada na mesa (antes dava 'Tem algo no caminho').
- **Painel de construção estilo Kenshi:** painel fixo embaixo (abas, ícones com custo, descrição), o jogo não pausa; escolhe o item, posiciona no mapa e segue com o mesmo item na mão; Q/E/R gira, botão direito ou Esc cancela.
- **Velocidade do personagem** aparece embaixo da Carga na ficha (m/s, muda com peso, fome, ferimentos e com andar/correr).
- **Velocidade do personagem:** agora só o número (m/s) embaixo do peso, sem barra.
- **Biblioteca (vila) e Ciência:** nova Biblioteca com a bibliotecária Dona Lívia (livros comuns e páginas de pesquisa); aba Ciência na construção com a estante de pesquisa improvisada (livros + página liberam projetos); Fogão (assa mais rápido, gasta energia da rede da vila) e Boneco de treinamento improvisado (treina Ataque até o nível 15).
- Biblioteca redonda com cúpula de cobre no lugar do curral (não sobrepõe mais outro prédio); loja avisa o peso que falta na mochila; removido o texto solto "preço"; velocidade mostra "anda / corre" do personagem.
- Estante de pesquisa com modelo novo (livros visíveis) e novas sub-abas de construção: Ciência, Cozinha (fogão) e Treino (boneco), no estilo do Kenshi.
- Pesquisa só com livros (fogão 6, boneco 4), escolhida na estante de pesquisa; a biblioteca vende só livros.
- Estante de pesquisa com interface própria: inventário só de livros e botão "Pesquisas" com os projetos que dá para pesquisar agora.
- Escada da biblioteca liberada (estantes saíram da frente), estantes da biblioteca com livros à vista e construções podem encostar em paredes e em outras construções (pegada real em vez de folga grande).
- Novas habilidades Pesquisa e Cozinha: quem pesquisa ou assa fica mais rápido conforme o nível e ganha nível praticando.
- Habilidades só com número (sem barra); velocidade mostra o valor do momento (parado 0, andando, correndo).
- Números das habilidades colados ao nome, em destaque (estilo Kenshi).
- Novo item Pano (retalho de tecido, não estanca sangue): usado na cama improvisada e no boneco de treino, vendido nas lojas de mochilas e no empório; dá para obter desmontando camas.
- Itens de cura ocupam espaço conforme a cura: estojo cirúrgico 2x2, pomada e kit 1x2, os mais fracos 1x1.
- Moradores da vila entram em casa, sobem e dormem numa cama (Tia Cora e Velha Ana passaram a morar na pousada por falta de cama na casa deles); "Pano limpo" virou "Curativo improvisado".
- Corrigido erro setPointerCapture ao tocar no minimapa, no mapa e na prévia do personagem.
- Tamanhos na mochila: saco de dormir 2x1, livro comum 2x1, material de construção 2x2.
- Balcão da casa do jogador virou móvel (sub-aba Móveis): dá para desmontar o que já vem na casa e construir outros.
- Balcão grande (o dobro do comprimento) na sub-aba Móveis.
- Dá para construir e desmontar móveis encostados na parede ou grandes: o personagem escolhe um ponto livre ao redor em vez de ir ao centro.
- Boneco de treino também treina a habilidade da arma em mãos (Lâmina curta, Espadas, Machados...) até o nível 15, além do Ataque.
- Com o andar de cima da casa à mostra, itens construídos no térreo (estante, fogão, boneco...) não podem ser tocados nem usados; só pela visão do térreo.
- Lutar também treina a habilidade da arma (acertar e bloquear), em ritmo menor que o boneco.
- Móveis novos: Baú (guarda qualquer item, 60 kg), Prateleira, Tapete (dá para andar e pôr móveis por cima) e Lamparina (luz fixa).
- Vida na vila: no almoço e à tarde os moradores sentam nas cadeiras (do bar e as que você construir fora de casa) e comem pão.
- Celular: botões de câmera maiores e sem texto cortado; barra de construção com fundo sólido.
- Nova sub-aba de construção "Estoque" (o Baú saiu de Móveis); abas da barra de construção quebram linha no celular.
- Celular: ao posicionar uma construção a barra vira só uma faixa de ações (o mapa fica livre); tocar na aba ativa recolhe/abre a lista de itens.
- Portões leste e oeste alinhados com a avenida principal; a biblioteca ganhou uma rua reta até a avenida (antes a rua passava por dentro da loja de armas).
- Configurações > Controles (abas Celular e PC): no PC dá para trocar todas as teclas (troca automática se repetir); no celular dá para arrastar e redimensionar cada parte da tela (mapa, velocidade, câmera, grupo, personagem, mensagens, menu) e restaurar o padrão.
- Configurações > Tela: tamanho do HUD e dos menus (Pequeno, Normal, Grande, Enorme); vale para mapa, botões, grupo, mensagens, janelas e barra de construção.
- Estoque: armário de comida (240 kg, só comida), caixa de minério (400 kg, só minério) e depósito grande (500 kg, qualquer item). Layouts do HUD no celular (Jogar/Construir/Livre) com ocultar/mostrar partes e botões da câmera, e troca automática para Construir. Balões de conversa entre NPCs (máx. 4 ao mesmo tempo, só perto da câmera).
- Minério (ferro e cobre) ocupa 2x2 no inventário; balões de fala no estilo dos painéis (fundo escuro, borda e faixa laranja).
- Conversas variadas (hora do dia, vento, reputação, nomes) e boatos com efeito: veio rico (+60% de minério por 1 dia), acampamento de saqueadores (marcado no mapa com tamanho e quantidade) e minério com preço em alta (+30% nas armarias por 1 dia).
- Boatos (veio rico, marcações no mapa e preço em alta) agora são salvos junto com o jogo.
- Recrutas agora vêm com aparência completa (cabelo, barba, porte, roupa) definida pelo mundo/save, igual aos moradores; o visual no jogo bate com o retrato. Saves antigos ganham o visual ao carregar.
- Treino no boneco: o golpe com a arma equipada acerta o boneco no meio da animação, ele balança e o som toca no impacto; o treinador fica mais perto do boneco.
- Animações de combate: bloqueio (impacto empurra para trás, braços cruzados, faíscas) e esquiva (passo lateral na direção contrária ao golpe, tronco para trás, pulinho e risco de vento).
- Combate com peso: pausa curta no impacto dos golpes e tremor de câmera (Configurações > Tela > Tremor de câmera). Tempestade de areia mais forte: chega e some aos poucos, mineração 40% mais lenta, visão dos inimigos mais curta, moradores se abrigam e aviso 'Tempestade' no topo. Noites perigosas: chacais rondam quem está fora da vila.
- Música: 4 faixas novas feitas no Gerador de Áudio (Deserto ao meio-dia, Vila mineradora, Noite nas dunas, Tempestade de areia). A trilha acompanha o momento: dia (4 faixas calmas se revezam), noite, tempestade e batalha.
- Tamanho: o arquivo principal caiu de 6,1 MB para 2,8 MB. Só as faixas essenciais (título, calma 1 e batalha) ficam dentro do index.html; as outras ficam na pasta mus/ e são baixadas só quando vão tocar. Se a pasta não estiver junto (ex.: abrindo o arquivo direto do disco), o jogo usa só as faixas embutidas.
- Música da noite: nova faixa Noite_02 (estilo Terraria) que se reveza com a Noite nas dunas.
- Personalização ampliada: tronco, braços/pernas e cabeça (3 tamanhos cada), roupa por cima da camisa (casaco, colete, capa), botas (baixa e cano alto), chapéus (aba, boné, turbante) com cor por peça, e código do visual (FERR1-...) para copiar e colar no criador. Moradores e recrutas também recebem essas peças.
- V167: parceiro de "Dois contra o deserto" recebe a história (arma, provisões); braços acompanham a largura do corpo e da roupa; capa passa atrás da mochila; página antiga em tela cheia não volta a tocar música
- V168: barba comprida não atravessa mais casaco, colete ou capa (corta na linha do queixo)
- V169: horizonte distante (estilo Distant Horizons): além dos blocos carregados, casas, ruínas e rochas grandes aparecem simplificadas, numa malha por bloco sem sombra; só liga em qualidade média ou alta, com opção em Configurações > Tela
- V170: abas e janelas no estilo da tela inicial (títulos em degradê de cobre, filete que se apaga, abas sublinhadas em letras espaçadas, botões do menu em texto espaçado, caixas com barra lateral)
- V171: ao sair para a tela inicial, o esquadrão e os civis somem da cena (ninguém fica andando parado); só a guarda volta
- V172: relevo novo com FastNoiseLite (MIT): dunas alongadas e cristas com deformação, encostas mais escuras, manchas de solo e rochas/mato por região; saves antigos e a semente 0 mantêm o relevo de senos (campo terv no save)
- V173: mundo grande opcional (Grande 2,5 km e Enorme 5 km) escolhido na tela de novo jogo: blocos decorados só perto da câmera, grade de colisão esparsa, busca de caminho em janela, terreno em pedaços de 100 m com menos detalhe ao longe, minimapa mostrando só o que está perto do grupo; mundo padrão e saves antigos seguem iguais; corrigido erro no cache de altura do relevo a mais de 250 m.
- V174: Configurações > Gráficos > Teste de desempenho: roda ~17 s (parado, câmera correndo, câmera alta) e gera um relatório copiável com FPS, tempo de cada etapa, aparelho, qualidade e quantos blocos/terrenos foram criados.
- V175: mundo grande mais leve (medido no celular com o teste de desempenho): acampamentos só viram gente quando alguém chega a ~170 m e voltam a dormir passados ~300 m (de ~800 para ~90 personagens ativos, simulação ~3,5x mais barata); guardas olham só inimigos próximos; terreno com menos detalhe em celular.
- V176: zoom e giro sem engasgo: a sombra distante liga/desliga sem refazer o tamanho da tela; o teste de desempenho ganhou a fase 'Girando e dando zoom'.
- V177: um desenho a menos por bloco (manchas de chão fundidas com as peças), para aliviar a CPU de desenho no celular.
- V178: serras nos mundos grandes (picos de ate ~160 m, cerca de 16% do mapa acima de 30 m), longe da vila; acampamentos, veios e ruinas nascem fora delas; encostas mais escuras no terreno e sombreado no minimapa. Mundos grandes criados antes desta versao mudam de layout.
- V179: serras sem 'respirar' quando a câmera anda: terreno mais detalhado (erro de forma ao trocar de nível caiu de ~11 m para ~4 m), serra nunca usa o nível mais grosso, e manchas planas de chão não aparecem mais nas encostas.
- V180: serras mais rochosas: relevo em degraus de camadas com pedras salientes, pedra cinza-parda em faixas (escura nas encostas, clara nos cumes) e blocos grandes de rocha espalhados nas encostas.
- V181: textura de rocha na própria malha das serras (placas, camadas e rachaduras, só onde o terreno é alto ou íngreme); removidos os blocos de pedra extras da V180.
- V182: horizonte distante em células de 200 m (uma malha por célula, montada um bloco por vez): bem menos chamadas de desenho; no teste do horizonte, +7 chamadas em vez de +14.
- V183: bicho desmaiado: tocar ou segurar no corpo abre um menu com Carregar e 'Saquear (mata o bicho)'; saquear dá a carne e o couro e mata o bicho de vez. Bichos já mortos continuam sendo saqueados com um toque.
- V184: lamparina usa 1 material + 1 eletrônico (novo item, vendido nas lojas) e pode ficar em cima dos móveis; armário de comida, caixa de minério e depósito grande precisam de pesquisa.
- V185: Fornalha (pesquisável) funde minério em lingotes de ferro e cobre; veios de cobre/ferro no pé das serras nos mundos grandes.
- V186: janela da fornalha (entrada, chama, seta de progresso, saída) com a energia da vila como combustível; fogão e fornalha puxam kW da rede enquanto trabalham.
- V187: minério bruto vale menos na venda (ferro 5, cobre 12); o lingote compensa.
- V188: lingote de ferro vende por 16 e o de cobre por 30.
- V189: comidas com tamanhos diferentes na grade (quanto mais fome recupera, maior).
- V190: teste de desempenho melhorado: fases Perto das serras e Acampamento inimigo, desenhos/triângulos/personagens por fase, % de quadros lentos, diagnóstico CPU/GPU, tempo de abrir e de começar a partida, resumo com nota.
- V191: teste de desempenho mede o tempo de abrir o jogo até o mundo ficar pronto (e não até o primeiro quadro, que esperava a aba ficar visível).
