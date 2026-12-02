---
name: game-studio-chat
description: Desenvolver jogos web por ChatGPT em modo Chat e GitHub Actions, roteando tarefas para arquitetura, Phaser, sprites, UI e playtest.
---

# Game Studio Chat

Skill local original, inspirada na divisão de responsabilidades do OpenAI Game Studio. Não é o plugin oficial instalado. Leia AGENTS.md e docs/UPSTREAM.md antes de escolher uma especialidade.

## Entrada e roteamento
Identifique tarefa, objetivo observável e restrições. Consulte a skill oficial correspondente pelo link do catálogo: arquitetura (web-game-foundations), implementação 2D (phaser-2d-game), interface (game-ui-frontend), recursos 2D (sprite-pipeline), QA (game-playtest). Para 3D, só migre mediante decisão explícita; consulte as três referências 3D. Em modo Chat, leia os arquivos manualmente e não presuma carregamento automático.

## Ciclo obrigatório
1. Inspecione arquivos, último commit e resultados da CI.
2. Defina critérios verificáveis e identifique dependências. Se houver dúvida estética não bloqueante, mantenha placeholder explicitamente rotulado.
3. Implemente a menor mudança coerente. Separe simulação, entrada, apresentação e assets; use dados configuráveis.
4. Crie ou atualize testes unitários e Playwright; mantenha ações do jogador reproduzíveis e estado observável sem expor segredos.
5. Faça commit atômico e consulte Actions. Corrija regressões com base em logs; não invente resultados.
6. Para mudanças visuais, capture imagens de estados relevantes e viewport desktop/mobile; inspecione as evidências quando acessíveis. Peça validação humana quando necessário.
7. Resuma arquivos, commit, estado da CI, decisões e limitações.

## Pipeline artístico
Aprove um quadro de referência antes de animar. Produza uma sequência coerente; normalize dimensões, pivô, baseline, transparência e duração por frame. Valide silhueta, anatomia, escala e continuidade. Use nearest-neighbor e uma escala inteira quando viável. Registre metadados no manifesto. Não confunda imagem conceitual com spritesheet funcional.

## Definição de pronto
Build e testes pertinentes aprovados, sem erros de console observados, mudanças documentadas e evidência visual disponível para tarefas gráficas. Se CI ou screenshots não forem acessíveis, reporte a pendência. Publicação é opt-in.
