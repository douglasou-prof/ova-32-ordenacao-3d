# Corrida das Barras — Algoritmos de Ordenação em 3D

**OVA 32 — Algoritmos e Programação**  
Cursos de Informática — Instituto Federal do Paraná (IFPR)

[![Publicado na Vercel](https://img.shields.io/badge/Vercel-vers%C3%A3o%20publicada-000000?logo=vercel)](https://ova-32-ordenacao-3d.vercel.app)
[![Licença MIT](https://img.shields.io/badge/c%C3%B3digo-MIT-blue)](LICENSE)
[![Conteúdo CC BY-NC-SA 4.0](https://img.shields.io/badge/conte%C3%BAdo-CC%20BY--NC--SA%204.0-green)](https://creativecommons.org/licenses/by-nc-sa/4.0/deed.pt-br)

## Resumo

Visualizador 3D em que o estudante escolhe um algoritmo de ordenação, ajusta o tamanho da fila e assiste às comparações e trocas animadas em barras coloridas, comparando o número de comparações e movimentos de cada método.

O objeto é uma micro-aplicação web 100% client-side: toda a lógica roda no navegador, sem
backend, banco de dados ou APIs pagas. Basta abrir a URL publicada para usar em laboratório
ou no celular.

- **Versão publicada:** https://ova-32-ordenacao-3d.vercel.app
- **Repositório:** https://github.com/douglasou-prof/ova-32-ordenacao-3d
- **Público-alvo:** Estudantes dos cursos de informática
- **Dificuldade sugerida:** Intermediária
- **Tempo estimado de atividade:** 20 a 30 minutos

## Objetivos de aprendizagem

- Descrever a ideia central de cinco algoritmos de ordenação.
- Interpretar comparações, trocas e movimentos em cada passo do algoritmo.
- Comparar o custo dos algoritmos pela quantidade de operações observada.
- Reconhecer o que significa a fila estar ordenada ao final da execução.

## Disciplina e conteúdos abordados

- **Disciplina principal:** Algoritmos e Programação
- **Disciplinas vinculadas:** Algoritmos e Programação · Estrutura de Dados
- **Conteúdos:** Algoritmos de ordenação (bolha, seleção, inserção, mergulho e rápida), comparações, trocas, complexidade, estabilidade.

## Como usar em sala de aula

### Para o professor

Execute o mesmo vetor em dois algoritmos e projete a cena; pare em pontos-chave e peça que os alunos prevejam a próxima troca. Ao final, compare as estatísticas de comparações e movimentos.

Sugestão de mediação: apresente o problema sem revelar a solução, registre no quadro as
estratégias propostas pela turma e use o feedback da ferramenta como evidência da
aprendizagem. A interface é responsiva e funciona em computadores do laboratório e em
smartphones, sem instalação.

### Para o aluno

Escolha um algoritmo, ajuste o tamanho da fila e use Animar ou os passos para acompanhar a ordenação. Observe as barras destacadas em amarelo (comparação) e rosa (troca) e responda ao quiz.

O botão **Reiniciar desafio** permite recomeçar a qualquer momento, sem perder o acesso à
ferramenta. O link **Sobre o OVA**, no cabeçalho, apresenta os créditos, os objetivos e a
licença.

## Tecnologias utilizadas

- React 19 + TypeScript
- Vite
- Three.js (cena 3D com `InstancedMesh`)
- Tailwind CSS
- Lucide React (ícones)
- 100% client-side: nenhum dado é enviado a servidores

## Como rodar localmente

Pré-requisito: Node.js 20 ou superior.

```bash
npm install
npm run dev
```

O servidor de desenvolvimento abre em `http://localhost:5173`.

Para gerar a versão de produção:

```bash
npm run build
npm run preview
```

## Publicação

O projeto é publicado na Vercel e vinculado a este repositório: cada `push` na branch
`main` gera um novo deploy automático.

## Acessibilidade e responsividade

- Textos alternativos e rótulos ARIA nos controles interativos.
- Navegação por teclado nos elementos acionáveis.
- Contraste adequado e respeito à preferência `prefers-reduced-motion`.
- Layout adaptável de 320 px a monitores de laboratório.

## Créditos e autoria

- **Autor:** Douglas Barbosa Sousa — Docente EBTT, Instituto Federal do Paraná (IFPR) — Campus Assis Chateaubriand
- **Ano de publicação:** 2026
- **Categoria:** Produção Didático-Tecnológica / Objeto Virtual de Aprendizagem (OVA)
- **Contexto:** Produção didático-tecnológica individual

## Licença

- **Conteúdo didático:** Creative Commons CC BY-NC-SA 4.0
- **Código-fonte:** MIT (ver arquivo [LICENSE](LICENSE))

Uso educacional livre, com atribuição ao autor e à instituição. É vedado o uso comercial
do conteúdo sem autorização.

_Última verificação automática: branch padrão `main`._
