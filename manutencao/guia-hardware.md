## MANUTENÇÃO DE HARDWARE

### O que é hardware

Hardware é toda a parte física do computador: os componentes que podemos ver e tocar. A manutenção de hardware é o trabalho de diagnosticar, reparar, trocar e fazer a manutenção dessas peças para que o equipamento volte a funcionar corretamente. Para fazer isso bem, é preciso conhecer cada componente, saber como ele falha e como testá-lo.

### Segurança na manutenção

Antes de abrir qualquer equipamento:

- Desligue o computador e retire o cabo da tomada.
- Pressione o botão de power por alguns segundos para descarregar a energia residual.
- Descarregue a eletricidade estática do corpo, tocando em uma parte metálica do gabinete ou usando pulseira antiestática.
- Trabalhe em bancada limpa, seca e bem iluminada, longe de carpetes.
- Segure placas e módulos pelas bordas, sem tocar nos contatos.
- Nunca abra a fonte de alimentação. Ela mantém carga elétrica perigosa mesmo desligada.

### Ferramentas do técnico

- Chaves Phillips (nº 1 e nº 2) e de fenda, de preferência magnéticas.
- Pulseira antiestática.
- Pinça e alicate de ponta fina.
- Multímetro, para testar tensões e continuidade.
- Testador de fonte.
- Pasta térmica e álcool isopropílico.
- Pincel macio e ar comprimido.
- Lanterna.
- Placa de diagnóstico POST (útil em placas-mãe sem vídeo).
- Pen drive de boot com ferramentas de teste.

### Componentes do computador

#### Placa-mãe

É a placa principal, onde todos os componentes se conectam. Ela define quais processadores, memórias e dispositivos podem ser usados. Possui soquete do processador, slots de memória, slots PCIe, conectores SATA e M.2, chipset, BIOS/UEFI e a bateria CR2032, que mantém o relógio e as configurações.

**Defeitos comuns:**

- Computador não liga ou não dá vídeo.
- Perda de data e hora, ou de configurações da BIOS (bateria fraca).
- Capacitores estufados ou vazando.
- Portas USB, áudio ou rede que deixam de funcionar.
- Curto-circuito por parafuso ou espaçador mal posicionado.

**O que fazer:** verifique a bateria (troque se estiver abaixo de cerca de 2,8 V), procure capacitores estufados, limpe a placa, reencaixe os componentes e confira os espaçadores. Defeitos em chips e trilhas exigem reparo especializado ou troca da placa.

#### Processador (CPU)

É o “cérebro” do computador, responsável por executar as instruções dos programas. Seu desempenho depende do número de núcleos, da frequência e do cache.

**Defeitos comuns:**

- Superaquecimento, com lentidão, travamentos e desligamento automático.
- Pinos tortos (em soquetes com pinos ou nos pinos do soquete).
- Dano por instalação incorreta ou pasta térmica mal aplicada.

**O que fazer:** monitore a temperatura, confira se o cooler está bem fixo, troque a pasta térmica e limpe o dissipador. O processador raramente queima sozinho. Antes de condená-lo, descarte outros problemas.

#### Cooler e refrigeração

Dissipa o calor do processador. Pode ser a ar (dissipador e ventilador) ou líquido (water cooler).

**Defeitos comuns:** ventilador travado ou barulhento, poeira acumulada, pasta térmica ressecada, fixação frouxa, bomba parada (no water cooler).

**O que fazer:** limpe, lubrifique ventiladores apenas quando o modelo permitir, troque ventiladores com defeito e renove a pasta térmica. Confirme que o cabo está ligado no conector CPU_FAN.

#### Memória RAM

Armazena temporariamente os dados que o processador está usando. É volátil: perde o conteúdo ao desligar. Os tipos mais comuns são DDR3, DDR4 e DDR5, e eles não são compatíveis entre si.

**Defeitos comuns:**

- Telas azuis e reinicializações aleatórias.
- Computador liga, mas não dá vídeo, com beeps.
- Programas travando sem motivo.
- Memória não reconhecida ou capacidade menor do que a instalada.

**O que fazer:** reencaixe os módulos, limpe os contatos, teste um módulo por vez e em slots diferentes, e rode o MemTest86. Módulos com erro devem ser substituídos.

#### Armazenamento: HD e SSD

- **HD (disco rígido):** armazena dados em discos magnéticos. É mais barato por capacidade, porém mais lento e sensível a quedas e vibração.
- **SSD SATA:** usa memória flash, sem peças móveis. É muito mais rápido e silencioso.
- **SSD NVMe (M.2):** é o mais rápido, ligado diretamente ao barramento PCIe.

**Defeitos comuns:**

- Barulho de clique ou arranhão no HD.
- Lentidão extrema, travamentos e arquivos corrompidos.
- Setores defeituosos (bad blocks).
- Disco não reconhecido na BIOS.
- SSD que perde desempenho ou fica somente leitura ao chegar ao fim da vida útil.

**O que fazer:** consulte o S.M.A.R.T. com o CrystalDiskInfo, teste a superfície com o HD Tune, verifique cabos SATA e de energia, e teste em outra porta ou outro computador. Se o disco estiver falhando, faça o backup imediatamente e substitua. HD com barulho mecânico não deve ser usado: cada minuto ligado pode piorar a perda de dados.

#### Fonte de alimentação

Converte a energia da tomada (corrente alternada) nas tensões usadas pelos componentes (+12 V, +5 V e +3,3 V). É uma das peças mais importantes e uma das que mais causam defeitos obscuros.

**Defeitos comuns:**

- Computador não liga ou desliga sozinho.
- Reinicializações aleatórias sob carga.
- Cheiro de queimado, ruído ou ventilador parado.
- Tensões fora da faixa aceitável.

**O que fazer:** teste com um testador de fonte ou multímetro, confira os conectores e, se possível, troque por uma fonte conhecida e boa para teste. Nunca abra ou repare a fonte sem treinamento específico. O risco de choque é real. Escolha sempre uma potência compatível com o conjunto e uma marca confiável.

#### Placa de vídeo (GPU)

Processa imagens e vídeo. Pode ser integrada ao processador ou dedicada, ligada ao slot PCIe e, em modelos mais potentes, também à fonte.

**Defeitos comuns:**

- Sem imagem ou imagem distorcida.
- Artefatos (pontos, listras, cores estranhas) na tela.
- Travamentos em jogos e programas pesados.
- Superaquecimento e ventiladores com defeito.

**O que fazer:** reencaixe a placa, confira os cabos de energia, limpe os ventiladores, teste em outro computador e verifique as temperaturas. Artefatos persistentes costumam indicar defeito na memória de vídeo ou no chip.

#### Gabinete e ventilação

Abriga e protege os componentes, além de organizar o fluxo de ar. Um bom fluxo de ar empurra o ar frio pela frente e expulsa o quente por trás e por cima.

**Defeitos comuns:** botões e portas frontais que não funcionam, cabos do painel frontal mal ligados, ventilação bloqueada por poeira ou por cabos soltos.

#### Monitor, teclado, mouse e periféricos

- **Monitor:** sem imagem, linhas, manchas ou brilho irregular. Teste outro cabo e outra entrada, e confira o cabo de energia. Defeitos internos geralmente exigem oficina.
- **Teclado e mouse:** teclas falhando, cliques duplos, sensor irregular. Costumam melhorar com limpeza. Teste em outra porta USB e em outro computador.
- **Impressoras:** atolamento de papel, cabeçotes entupidos, cartuchos ou toner incorretos. Limpe os caminhos de papel e use os utilitários de limpeza do fabricante.
- **Nobreak e estabilizador:** protegem contra quedas e picos de energia. A bateria do nobreak precisa ser trocada a cada 2 a 3 anos, em média.

#### Notebooks

Seguem os mesmos princípios, mas com peças mais compactas e integradas. Componentes comuns de troca: bateria, memória, SSD/HD, teclado, tela, ventilador, dobradiças e carregador.

**Defeitos comuns:** bateria que não carrega ou dura pouco, tela quebrada, teclado com falhas, superaquecimento, conector de carregamento folgado, dobradiças soltas.

**Cuidado:** antes de abrir, retire a bateria (quando removível) ou desconecte-a internamente, e anote a posição dos parafusos, que costumam ter tamanhos diferentes.

### Processo de diagnóstico de hardware

Um bom técnico segue um método, em vez de trocar peças por tentativa:

1. **Ouça o problema.** Pergunte quando começou, o que mudou, se houve queda, líquido ou queda de energia.
2. **Observe.** Veja sinais externos: cabos, luzes, ruídos, cheiro, aquecimento.
3. **Reproduza o defeito.** Ligue o equipamento e anote exatamente o que acontece.
4. **Isole a causa.** Teste uma peça por vez: monte o mínimo necessário (placa, processador, uma memória e fonte) e vá acrescentando componentes.
5. **Troque por peça conhecida e boa** para confirmar o defeito.
6. **Repare ou substitua** e teste novamente por tempo suficiente.
7. **Documente** o que foi feito.

### Beeps e códigos do POST

Ao ligar, a placa-mãe faz um autoteste (POST). Se encontra problema, pode emitir sinais sonoros ou acender LEDs de diagnóstico. Os padrões variam conforme o fabricante da BIOS, por isso consulte o manual da placa. De modo geral:

- Sem beeps e sem vídeo: fonte, placa-mãe ou processador.
- Beeps contínuos ou repetidos: geralmente memória RAM.
- Sequências longas e curtas: frequentemente placa de vídeo.
- Um beep curto: costuma indicar que o POST foi concluído sem erros.

### Sintomas e causas prováveis

| Sintoma                             | Causas prováveis                                                 |
| ----------------------------------- | ---------------------------------------------------------------- |
| Não liga, sem nenhum sinal          | Cabo ou tomada, fonte, botão de power, placa-mãe                 |
| Liga, ventiladores giram, sem vídeo | Memória RAM, placa de vídeo, cabo ou monitor, processador        |
| Desliga sozinho                     | Superaquecimento, fonte fraca, curto-circuito                    |
| Reinicia aleatoriamente             | Fonte, memória RAM, superaquecimento                             |
| Tela azul frequente                 | Memória RAM, disco, driver (software)                            |
| Muito lento                         | HD com defeito, pouca RAM, superaquecimento                      |
| Barulho de clique                   | HD em falha (fazer backup já)                                    |
| Barulho alto de ventilador          | Poeira, ventilador desgastado, temperatura alta                  |
| Cheiro de queimado                  | Fonte, capacitor ou componente queimado (desligar imediatamente) |
| Portas USB sem funcionar            | Cabo do painel frontal, placa-mãe, falta de energia              |
| Imagem distorcida                   | Placa de vídeo, cabo, monitor                                    |

### Testes e ferramentas de hardware

- **Multímetro:** mede tensão, resistência e continuidade em cabos, fontes e baterias.
- **Testador de fonte:** verifica rapidamente se as tensões da fonte estão corretas.
- **Placa de diagnóstico POST:** mostra códigos numéricos de erro da placa-mãe.
- **MemTest86:** testa a memória RAM a fundo.
- **CrystalDiskInfo e HD Tune:** avaliam a saúde e a superfície dos discos.
- **HWMonitor e HWiNFO:** exibem temperaturas, tensões e rotação dos ventiladores.
- **Prime95, OCCT e FurMark:** testes de estresse de CPU, fonte e placa de vídeo.

### Reparo ou substituição?

Na manutenção de hardware, muitas peças são trocadas em vez de reparadas, porque o custo de conserto é maior do que o da peça nova. Em geral:

- **Substituir:** memória, HD/SSD, fonte, cooler, ventiladores, cabos, bateria.
- **Reparar (quando compensa):** conectores soldados, capacitores estufados em placas, limpeza por oxidação ou líquido derramado.
- **Avaliar custo-benefício:** placas-mãe e placas de vídeo de modelos antigos podem custar mais para consertar do que para trocar por equivalentes.

### Limpeza após derramamento de líquido

1. Desligue imediatamente e desconecte da tomada. Remova a bateria, se possível.
2. Não ligue para testar.
3. Desmonte o que for possível e seque com ar e panos que não soltem fiapos.
4. Limpe resíduos com álcool isopropílico e pincel macio.
5. Deixe secar por pelo menos 24 horas em local ventilado antes de testar.
6. Se o líquido era doce ou ácido (refrigerante, suco), a limpeza deve ser mais cuidadosa, pois o açúcar e os ácidos corroem as trilhas.

### Descarte correto de peças

Peças eletrônicas contêm metais pesados e materiais que não devem ir para o lixo comum. Encaminhe pilhas, baterias, placas e monitores a pontos de coleta de lixo eletrônico, a lojas que recebem esse material ou a empresas especializadas em descarte.

### Dicas finais para o técnico

- Nunca force um encaixe. Se não entra, está errado.
- Fotografe a montagem antes de desmontar.
- Guarde os parafusos organizados por tipo.
- Anote o modelo e o número de série de cada peça.
- Antes de qualquer reparo, faça ou confirme o backup dos dados do cliente.
- Teste sempre o equipamento por um tempo antes de entregá-lo.
