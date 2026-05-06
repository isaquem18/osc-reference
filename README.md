# Mamede — Base de Conhecimento

Biblioteca de referência do projeto de consultoria contábil e de pessoas para Organizações da Sociedade Civil (OSCs).

## O que é

Uma estrutura de pastas em Markdown com referências legais, normas técnicas, bibliografia, fontes oficiais e materiais estratégicos do negócio. **Não é um sistema RAG técnico** — é um arcabouço de consulta humano-legível, também usado pelo Claude Code como contexto.

## Como navegar

Comece por [`INDICE.md`](INDICE.md). Cada pasta numerada (`01-`, `02-`, ...) tem um `README.md` próprio explicando o escopo.

## Como contribuir

1. Identifique a categoria
2. Copie o template adequado de [`_templates/`](_templates/)
3. Preencha o frontmatter — especialmente `fonte_oficial`, `status` e `ultima_revisao`
4. Adicione uma entrada em [`INDICE.md`](INDICE.md)

## Para quem usa Claude Code aqui

O arquivo [`CLAUDE.md`](CLAUDE.md) é carregado automaticamente e dá ao assistente as regras de uso da base.
