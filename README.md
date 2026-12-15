# Despesas do mês

Aplicativo web para controle de despesas e receitas mensais pessoais. Sem dependências nem etapa de build.

## Funcionalidades

- Lançar despesas e receitas com descrição, valor, categoria, data e situação
- Editar e excluir (com "Desfazer")
- Resumo do mês: receitas, total gasto, saldo, já pago, a pagar e sobra do orçamento
- Orçamento mensal, que vale para os meses seguintes até ser alterado
- Gastos por categoria
- Gráfico de receitas e despesas em seis meses
- Copiar os lançamentos fixos do mês anterior
- Busca e filtros por tipo, categoria e situação
- Backup: exportar e importar um arquivo `.json`
- Instalável no celular e no computador, com uso sem internet (quando hospedado)

## Como usar

Abra o `index.html` no navegador, ou publique a pasta no GitHub Pages para poder instalar o aplicativo.

## Armazenamento

- No navegador: `localStorage` (chave `despesas-v1`). Os dados não vão para o repositório nem passam de um aparelho para outro; use o backup para isso.
- Como artifact do Claude: os dados ficam na conta do usuário, privados, e sincronizam entre dispositivos.

Não coloque arquivos de backup no repositório: eles contêm seus dados financeiros.
