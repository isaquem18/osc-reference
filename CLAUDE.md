# Base de Conhecimento — Consultoria Contábil e RH para OSCs

Esta pasta é a **biblioteca de referência** do projeto de consultoria voltado a Organizações da Sociedade Civil (OSCs). Ao trabalhar nela, **trate-a como fonte primária** sobre legislação, normas técnicas, bibliografia e estratégia do negócio.

## Propósito

Servir como contexto persistente para:
- Consulta humana durante o desenvolvimento do negócio
- O Claude (você) responder com base em fontes verificadas, não em conhecimento genérico

## Mapa da estrutura

| Pasta | O que mora aqui |
|---|---|
| `_templates/` | Modelos com frontmatter para criar novos arquivos |
| `01-legislacao/` | Marcos legais (MROSC, tributário, trabalhista, voluntariado) |
| `02-contabilidade/` | ITG 2002, plano de contas, demonstrações, prestação de contas |
| `03-pessoas-rh/` | CLT aplicada, voluntariado, políticas internas, folha/encargos |
| `04-bibliografia/` | Livros, artigos, cursos |
| `05-fontes-oficiais/` | Links curados (Planalto, CFC, RFB, IPEA/Mapa OSC, ABONG, GIFE) |
| `06-negocio/` | Estratégia: proposta de valor, público, serviços, preço, concorrência |
| `07-cases-clientes/` | Casos reais (anonimizados) — futuro |
| `INDICE.md` | Índice navegável de todos os arquivos de referência |

## Regras de uso (importantes)

1. **Cite o arquivo fonte** ao responder com base em conteúdo desta pasta — ex.: *"segundo `01-legislacao/osc-marco-regulatorio/lei-13019-2014.md`..."*.
2. **Verifique vigência**: cada arquivo tem frontmatter com `status` (vigente/revogada) e `ultima_revisao`. Se `ultima_revisao` for **mais de 6 meses atrás** ou se `status` ≠ `vigente`, **sinalize antes** de usar como referência confiável.
3. **Nunca invente**: se a informação não está aqui, diga que não há registro nesta base e sugira pesquisar a fonte oficial (vide `05-fontes-oficiais/`).
4. **Priorize fonte oficial**: Planalto > CFC > IN/Resolução > literatura secundária.
5. **Idioma**: tudo em português.

## Workflow ao adicionar conteúdo

1. Identifique a categoria → vá para a pasta correta
2. Copie o template apropriado de `_templates/`
3. Preencha o frontmatter (especialmente `fonte_oficial`, `status` e `ultima_revisao`)
4. Adicione uma linha em `INDICE.md`

## Padrão de frontmatter

```yaml
---
titulo: "..."
tipo: lei-federal | decreto | in-rfb | resolucao-cfc | nbc | livro | artigo
fonte_oficial: "https://..."
data_publicacao: "AAAA-MM-DD"
vigencia_inicio: "AAAA-MM-DD"
vigencia_fim: null
status: vigente
ultima_revisao: "AAAA-MM-DD"
alteracoes_recentes: []
tags: []
---
```
