export type OvaConfig = {
  numero: number
  slug: string
  titulo: string
  tituloCurto: string
  subtitulo: string
  disciplina: string
  disciplinasVinculadas: string[]
  descricao: string
  objetivos: string[]
  publico: string
  categoria: string
  autor: {
    nome: string
    cargo: string
    instituicao: string
    campus: string
  }
  ano: number
  licencaConteudo: string
  licencaCodigo: string
  repoUrl: string
}

export const ovaConfig: OvaConfig = {
  numero: 32,
  slug: "ova-32-ordenacao-3d",
  titulo: "Corrida das Barras — Algoritmos de Ordenação em 3D",
  tituloCurto: "Corrida das Barras",
  subtitulo: "Veja bolha, seleção, inserção, mergulho e rápida ordenando a mesma fila de barras em 3D, passo a passo.",
  disciplina: "Algoritmos e Programação",
  disciplinasVinculadas: ["Algoritmos e Programação", "Estrutura de Dados"],
  descricao:
    "Visualizador 3D em que o estudante escolhe um algoritmo de ordenação, ajusta o tamanho da fila e assiste às comparações e trocas animadas em barras coloridas, comparando o número de comparações e movimentos de cada método.",
  objetivos: [
    "Descrever a ideia central de cinco algoritmos de ordenação.",
    "Interpretar comparações, trocas e movimentos em cada passo do algoritmo.",
    "Comparar o custo dos algoritmos pela quantidade de operações observada.",
    "Reconhecer o que significa a fila estar ordenada ao final da execução.",
  ],
  publico: 'Estudantes dos cursos de informática',
  categoria: 'Produção Didático-Tecnológica / Objeto Virtual de Aprendizagem (OVA)',
  autor: {
    nome: "Douglas Barbosa Sousa",
    cargo: "Docente EBTT",
    instituicao: "Instituto Federal do Paraná (IFPR)",
    campus: "Campus Assis Chateaubriand",
  },
  ano: 2026,
  licencaConteudo: 'Creative Commons CC BY-NC-SA 4.0',
  licencaCodigo: 'MIT',
  repoUrl: "https://github.com/douglasou-prof/ova-32-ordenacao-3d",
}
