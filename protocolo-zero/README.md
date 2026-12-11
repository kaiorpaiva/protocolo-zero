# Protocolo Zero

Serious game 2D sobre criptografia clássica (César, trilhos e Vigenère), feito em HTML, CSS e JavaScript puro.
A Maya anda pelo hospital, acha pistas, quebra cifras para abrir portas e usa as mesmas cifras para enganar os drones.

## Rodar
Abra o `index.html` no navegador. Não precisa instalar nada.

## Testes (requer Node.js)
    node --test tests/*.test.js

## Estrutura
- `js/cifras.js`: algoritmos das cifras (sem tela)
- `js/fases.js`: dados dos 3 setores (mapa, textos, dicas, falas). Para mudar um setor, mexa só aqui
- `js/ferramentas.js`: disco de César, trilhos com analisador de frequência, grade de Vigenère e terminal final
- `js/arte.js`: desenho da Maya, drones e cenário
- `js/jogo.js`: movimento, colisão, regras, estrelas e Manual de Campo
- `css/`: visual
- `tests/`: testes das cifras e dos mapas
- `docs/`: GDD e resultados do teste com colegas
- `assets/`: sons e imagens (anotar a licença de cada um aqui no README)
- `tracks/`: trilhas musicais do jogo

## Situação
- [x] Setor 1: Recepção (César)
- [x] Setor 2: Laboratório (trilhos)
- [x] Setor 3: Sala dos Servidores (Vigenère) e desafio final com duas cifras
- [x] Estrelas, barra de upload, dicas e Manual de Campo
- [x] Música de menu (`tracks/sinal-fantasma.wav`) e música de gameplay (`tracks/protocolo-em-movimento.wav`)
- [ ] Sprites mais elaborados (hoje tudo é desenhado em código)
- [ ] Teste com colegas e ajustes

## Como trabalhar em equipe
Um branch por tarefa (`setor-2-arte`, `som`), pull request e outra pessoa revisa antes do merge.
