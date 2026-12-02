# Pipeline de sprites v1

Ferramentas próprias em Python/Pillow, sem API paga. A imagem original ou gerada é entrada; as ferramentas não geram arte por IA.

## Comandos
Executados pelo agente ou por Actions, na raiz do projeto:

    python -m pip install -r requirements-tools.txt
    python -m unittest discover -s tests/python -v
    python -m tools.demo_sprites --out artifacts/sprites
    python -m tools.validate_assets

Para uma sequência real de 6 frames, cada slot 128x128:

    python -m tools.sprites reference --seed seed.png --out work/reference.png --frames 6 --columns 6 --slot-width 128 --slot-height 128
    python -m tools.sprites normalize --input raw.png --out public/assets/characters/hero/walk --frames 6 --columns 6 --slot-width 128 --slot-height 128 --width 96 --height 96 --fps 12 --name walk --origin "descrição da origem" --license "licença"
    python -m tools.sprites register --asset-dir public/assets/characters/hero/walk --key hero-walk --group characters

O raw precisa ser PNG com transparência real e dimensões exatamente iguais ao grid declarado. Não existe remoção de fundo automática: preservamos a arte e a transparência original. O normalizador usa escala comum <=1, nearest-neighbor, não redimensiona cada pose para preencher o quadro. Para ataques, saltos ou armas, informe anchors.json (array de [x,y] em coordenadas de cada slot) via --anchors e --pivot X Y; o fallback usa base visível de cada frame e pode não coincidir com o pé real. Escolha canvas suficiente para evitar corte. --lock-seed aceita PNG exatamente do tamanho final e substitui o frame 0 sem alterar pixels. --durations permite tempos em ms por frame; --no-loop desliga repetição no preview. GIF é apenas revisão (tempo quantizado e fundo opaco); PNG atlas é runtime.

## Saídas
- frames/frame-NNN.png: quadros RGBA
- atlas.png: faixa horizontal de frames uniformes
- animation.json: geometria, pivô em pixels, temporização, direção, eventos e hash
- contact-sheet.png: fundos claros/escuros
- preview.gif: animação para revisão

## Workflow
CI gera fixture geométrica sintética, roda testes e publica artefato sprite-pipeline-evidence. Fixture não é personagem final e não entra no manifesto de produção. O workflow manual Sprite Workshop processa entradas já commitadas no repo e disponibiliza resultados; por segurança não altera o repositório. Revisar a arte e registrar no manifesto são etapas explícitas. O asset precisa ser integrado à cena e testado visualmente antes de aprovação.
