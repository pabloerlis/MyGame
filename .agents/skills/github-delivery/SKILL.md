---
name: github-delivery
description: Entregar alterações pelo GitHub e validar GitHub Actions, artefatos, logs e publicação opcional sem terminal local.
---

# github-delivery

## Operação
Confirme repo, branch e HEAD. Leia arquivos existentes e workflow; não sobrescreva alteração concorrente. Agrupe mudanças relacionadas em commit atômico, preserve base tree, use atualização fast-forward com SHA esperado. Não reescreva histórico.
O modo Chat acessa GitHub via conector; não executa automaticamente instruções do repositório. Actions só executa código/pipelines, não uma IA independente. Não introduza chaves de IA, serviços pagos ou execução de scripts remotos não revisados.

## Pipeline
- Verificação de dependências: fixe versões; versionar package-lock.json; npm ci quando existir. Não esconda falha com continue-on-error.
- Validação: tipos, unidades, build, Playwright chromium e matriz desktop/mobile. Evidências em upload-artifact, inclusive em falhas.
- Consulte execução por commit/evento, jobs e logs. Se não há run, registre ausência; não suponha disparo ou sucesso. Se for necessário workflow_dispatch e não houver ferramenta disponível, dê link e instrução concreta.
- Download de dist e relatórios somente quando artefato retornado. Não invente URL nem faça afirmações sobre screenshots não vistas.
- Deploy opt-in: Pages só após testes e autorização. Não altere visibilidade; lembre que Pages pode ser público. Verifique base relativa e URL após publicação.

## Segurança
Permissão padrão contents: read; eleve pages/id-token apenas no job autorizado. Não execute PR não confiável com segredos. Fixe ações em SHA quando houver verificação e processo de atualização. Revise dependências e licenças; proteja tokens e não exponha dados em logs.

## Entrega
Informe commit, escopo, arquivos, status por etapa, links reais de run/artefatos e pendências. Se o acesso for parcial, declare. Não prometa trabalho em segundo plano.
