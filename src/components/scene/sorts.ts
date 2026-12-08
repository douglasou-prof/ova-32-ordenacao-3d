export type AlgoId = 'bubble' | 'selection' | 'insertion' | 'merge' | 'quick'

export type Barra = { id: number; valor: number }

export type SortStep = {
  itens: Barra[]
  comparando: number[]
  trocando: number[]
  ordenados: number[]
  destaque?: number[]
  descricao: string
  comparacoes: number
  trocas: number
}

export const ALGORITMOS: Record<
  AlgoId,
  {
    nome: string
    curto: string
    resumo: string
    ideia: string
    complexidade: string
    dica: string
    cor: string
  }
> = {
  bubble: {
    nome: 'Ordenação por Bolha',
    curto: 'Bolha',
    resumo: 'Compara vizinhos e troca quando estão fora de ordem.',
    ideia:
      'O algoritmo percorre a fila várias vezes. Em cada passagem, compara cada par de vizinhos e troca quando o da esquerda é maior. Os maiores "borbulham" para o fim da fila a cada passagem.',
    complexidade: 'O(n²) comparações no pior caso',
    dica: 'A parte final da fila fica verde porque já está na posição definitiva.',
    cor: '#38bdf8',
  },
  selection: {
    nome: 'Ordenação por Seleção',
    curto: 'Seleção',
    resumo: 'Procura o menor elemento e o coloca na posição certa.',
    ideia:
      'A cada rodada, o algoritmo varre o trecho ainda não ordenado em busca do menor valor e o troca com a primeira posição livre. São poucas trocas, mas muitas comparações.',
    complexidade: 'O(n²) comparações, no máximo n−1 trocas',
    dica: 'O marcador amarelo mostra o menor candidato encontrado até agora.',
    cor: '#a78bfa',
  },
  insertion: {
    nome: 'Ordenação por Inserção',
    curto: 'Inserção',
    resumo: 'Pega a próxima barra e a encaixa no lugar certo.',
    ideia:
      'Funciona como organizar cartas na mão: pega a próxima barra da fila e vai deslocando as maiores para a direita até encontrar o espaço correto para inseri-la.',
    complexidade: 'O(n²) no pior caso, quase linear em filas quase ordenadas',
    dica: 'As barras à esquerda formam a parte já ordenada, como a mão de cartas.',
    cor: '#34d399',
  },
  merge: {
    nome: 'Ordenação por Intercalação (Merge Sort)',
    curto: 'Merge',
    resumo: 'Divide a fila pela metade e intercala as partes ordenadas.',
    ideia:
      'O algoritmo divide a fila até sobrar um elemento por parte e depois intercala pares de partes ordenadas, comparando sempre os primeiros elementos de cada lado.',
    complexidade: 'O(n log n) comparações',
    dica: 'Repare que os números aparecem em blocos ordenados que vão crescendo.',
    cor: '#fbbf24',
  },
  quick: {
    nome: 'Ordenação Rápida (Quick Sort)',
    curto: 'Rápida',
    resumo: 'Escolhe um pivô e separa menores e maiores.',
    ideia:
      'O algoritmo escolhe um pivô, coloca os menores à esquerda e os maiores à direita e repete o processo nas duas partes. O pivô fica na posição definitiva.',
    complexidade: 'O(n log n) em média, O(n²) no pior caso',
    dica: 'A barra laranja é o pivô da rodada: ele fica no lugar certo ao final da partição.',
    cor: '#f472b6',
  },
}

export const ORDEM_ALGORITMOS: AlgoId[] = ['bubble', 'selection', 'insertion', 'merge', 'quick']

export function valoresAleatorios(n: number, semente = Date.now()): number[] {
  let s = semente % 2147483647
  if (s <= 0) s += 2147483646
  const rnd = () => {
    s = (s * 16807) % 2147483647
    return (s - 1) / 2147483646
  }
  const valores = Array.from({ length: n }, (_, i) => i + 1)
  for (let i = valores.length - 1; i > 0; i -= 1) {
    const j = Math.floor(rnd() * (i + 1))
    ;[valores[i], valores[j]] = [valores[j], valores[i]]
  }
  return valores
}

function copiar(itens: Barra[]): Barra[] {
  return itens.map((item) => ({ ...item }))
}

export function gerarPassos(algo: AlgoId, valores: number[]): SortStep[] {
  const itens: Barra[] = valores.map((valor, id) => ({ id, valor }))
  const passos: SortStep[] = []
  let comparacoes = 0
  let trocas = 0

  const registrar = (
    descricao: string,
    comparando: number[] = [],
    trocando: number[] = [],
    ordenados: number[] = [],
    destaque: number[] = [],
  ) => {
    passos.push({
      itens: copiar(itens),
      comparando,
      trocando,
      ordenados,
      destaque,
      descricao,
      comparacoes,
      trocas,
    })
  }

  const n = itens.length
  registrar('Fila embaralhada: observe as alturas antes de começar.', [], [], [])

  if (algo === 'bubble') {
    for (let fim = n - 1; fim > 0; fim -= 1) {
      let trocou = false
      for (let i = 0; i < fim; i += 1) {
        comparacoes += 1
        registrar(
          `Comparando ${itens[i].valor} e ${itens[i + 1].valor}: ${itens[i].valor > itens[i + 1].valor ? 'estão fora de ordem.' : 'já estão em ordem.'}`,
          [i, i + 1],
          [],
          range(fim + 1, n),
        )
        if (itens[i].valor > itens[i + 1].valor) {
          trocas += 1
          ;[itens[i], itens[i + 1]] = [itens[i + 1], itens[i]]
          trocou = true
          registrar(
            `Trocando ${itens[i + 1].valor} com ${itens[i].valor}.`,
            [],
            [i, i + 1],
            range(fim + 1, n),
          )
        }
      }
      if (!trocou) break
    }
  } else if (algo === 'selection') {
    for (let i = 0; i < n - 1; i += 1) {
      let menor = i
      for (let j = i + 1; j < n; j += 1) {
        comparacoes += 1
        registrar(
          `Procurando o menor: comparando ${itens[j].valor} com ${itens[menor].valor}.`,
          [menor, j],
          [],
          range(0, i),
        )
        if (itens[j].valor < itens[menor].valor) menor = j
      }
      if (menor !== i) {
        trocas += 1
        ;[itens[i], itens[menor]] = [itens[menor], itens[i]]
        registrar(`Colocando ${itens[i].valor} na posição ${i + 1}.`, [], [i, menor], range(0, i))
      }
      registrar(`Posição ${i + 1} definida com ${itens[i].valor}.`, [], [], range(0, i + 1))
    }
  } else if (algo === 'insertion') {
    for (let i = 1; i < n; i += 1) {
      let j = i
      while (j > 0) {
        comparacoes += 1
        registrar(
          `Comparando ${itens[j - 1].valor} com ${itens[j].valor} para encaixar a barra.`,
          [j - 1, j],
          [],
          range(0, i),
        )
        if (itens[j - 1].valor <= itens[j].valor) break
        trocas += 1
        ;[itens[j - 1], itens[j]] = [itens[j], itens[j - 1]]
        registrar(`Deslocando ${itens[j].valor} para a esquerda.`, [], [j - 1, j], range(0, i))
        j -= 1
      }
    }
  } else if (algo === 'merge') {
    const mesclar = (esq: number, meio: number, dir: number) => {
      const esquerda = itens.slice(esq, meio + 1)
      const direita = itens.slice(meio + 1, dir + 1)
      let i = 0
      let j = 0
      let k = esq
      while (i < esquerda.length && j < direita.length) {
        comparacoes += 1
        registrar(
          `Intercalando: ${esquerda[i].valor} (esquerda) e ${direita[j].valor} (direita).`,
          [k],
          [],
          [],
          range(esq, dir + 1),
        )
        if (esquerda[i].valor <= direita[j].valor) {
          itens[k] = esquerda[i]
          i += 1
        } else {
          itens[k] = direita[j]
          j += 1
        }
        trocas += 1
        registrar(`Escrevendo ${itens[k].valor} na posição ${k + 1}.`, [], [k], [], range(esq, dir + 1))
        k += 1
      }
      while (i < esquerda.length) {
        itens[k] = esquerda[i]
        i += 1
        trocas += 1
        registrar(`Sobra da esquerda: escrevendo ${itens[k].valor}.`, [], [k], [], range(esq, dir + 1))
        k += 1
      }
      while (j < direita.length) {
        itens[k] = direita[j]
        j += 1
        trocas += 1
        registrar(`Sobra da direita: escrevendo ${itens[k].valor}.`, [], [k], [], range(esq, dir + 1))
        k += 1
      }
    }
    const ordenar = (esq: number, dir: number) => {
      if (esq >= dir) return
      const meio = Math.floor((esq + dir) / 2)
      ordenar(esq, meio)
      ordenar(meio + 1, dir)
      mesclar(esq, meio, dir)
    }
    ordenar(0, n - 1)
  } else {
    const ordenar = (esq: number, dir: number) => {
      if (esq >= dir) return
      const pivo = itens[dir]
      let menor = esq
      for (let i = esq; i < dir; i += 1) {
        comparacoes += 1
        registrar(
          `Pivô ${pivo.valor}: comparando com ${itens[i].valor}.`,
          [i],
          [],
          [],
          [dir],
        )
        if (itens[i].valor < pivo.valor) {
          if (i !== menor) {
            trocas += 1
            ;[itens[i], itens[menor]] = [itens[menor], itens[i]]
            registrar(`Trocando ${itens[menor].valor} com ${itens[i].valor}.`, [], [i, menor], [], [dir])
          }
          menor += 1
        }
      }
      ;[itens[menor], itens[dir]] = [itens[dir], itens[menor]]
      trocas += 1
      registrar(`Pivô ${itens[menor].valor} na posição definitiva ${menor + 1}.`, [], [menor, dir], [menor])
      ordenar(esq, menor - 1)
      ordenar(menor + 1, dir)
    }
    ordenar(0, n - 1)
  }

  registrar('Fila ordenada! Todas as barras estão em ordem crescente.', [], [], range(0, n))
  return passos
}

function range(inicio: number, fim: number): number[] {
  return Array.from({ length: Math.max(0, fim - inicio) }, (_, i) => inicio + i)
}

export const QUIZ = [
  {
    pergunta: 'Qual algoritmo compara apenas vizinhos e vai empurrando os maiores para o fim da fila?',
    opcoes: ['Ordenação por seleção', 'Ordenação por bolha', 'Merge Sort', 'Quick Sort'],
    correta: 1,
    explicacao: 'Na bolha, cada passagem compara pares vizinhos e troca quando estão fora de ordem.',
  },
  {
    pergunta: 'No Quick Sort, o que o pivô representa?',
    opcoes: [
      'O maior elemento da fila',
      'Um valor sorteado que nunca muda',
      'O elemento usado como referência para separar menores e maiores',
      'O número de trocas realizadas',
    ],
    correta: 2,
    explicacao: 'O pivô divide a fila: menores à esquerda, maiores à direita, e termina na posição definitiva.',
  },
  {
    pergunta: 'Por que o Merge Sort costuma fazer menos comparações que a bolha em filas grandes?',
    opcoes: [
      'Porque usa números menores',
      'Porque divide a fila e intercala partes já ordenadas (n log n)',
      'Porque nunca troca elementos',
      'Porque ignora os valores repetidos',
    ],
    correta: 1,
    explicacao: 'A divisão em partes e a intercalação reduzem o número de comparações para cerca de n log n.',
  },
]
