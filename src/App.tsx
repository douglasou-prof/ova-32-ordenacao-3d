import { useCallback, useEffect, useMemo, useState } from 'react'
import {
  ArrowLeftRight,
  BarChart3,
  Camera,
  ChevronLeft,
  ChevronRight,
  Gauge,
  Lightbulb,
  MousePointerClick,
  Pause,
  Play,
  Scale,
  Shuffle,
  Sparkles,
  Trophy,
} from 'lucide-react'
import { Layout } from './components/Layout'
import {
  Card,
  Feedback,
  GhostButton,
  Hint,
  PrimaryButton,
  Progress,
  RestartButton,
  ScorePill,
  SectionTitle,
  StatBox,
} from './components/ui'
import { BarsScene, type BarPick } from './components/scene/BarsScene'
import { ALGORITMOS, ORDEM_ALGORITMOS, QUIZ, gerarPassos, valoresAleatorios, type AlgoId } from './components/scene/sorts'
import { ovaConfig } from './ova.config'

export default function App() {
  const [algo, setAlgo] = useState<AlgoId>('bubble')
  const [tamanho, setTamanho] = useState(14)
  const [semente, setSemente] = useState(() => Date.now())
  const [step, setStep] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [speed, setSpeed] = useState(1)
  const [resetSignal, setResetSignal] = useState(0)
  const [picked, setPicked] = useState<BarPick | null>(null)
  const [visited, setVisited] = useState<number[]>([0])
  const [answers, setAnswers] = useState<(number | null)[]>([null, null, null])
  const [checked, setChecked] = useState(false)
  const [finished, setFinished] = useState(false)

  const valores = useMemo(() => valoresAleatorios(tamanho, semente), [tamanho, semente])
  const passos = useMemo(() => gerarPassos(algo, valores), [algo, valores])
  const total = passos.length
  const atual = passos[Math.min(step, total - 1)]
  const ultimo = step >= total - 1

  const comparacao = useMemo(
    () =>
      ORDEM_ALGORITMOS.map((id) => {
        const lista = gerarPassos(id, valores)
        const fim = lista[lista.length - 1]
        return { id, comparacoes: fim.comparacoes, trocas: fim.trocas, passos: lista.length }
      }),
    [valores],
  )

  const irPara = useCallback(
    (indice: number) => {
      const destino = Math.max(0, Math.min(total - 1, indice))
      setStep(destino)
      setVisited((anterior) => (anterior.includes(destino) ? anterior : [...anterior, destino]))
    },
    [total],
  )

  useEffect(() => {
    if (!playing) return
    const intervalo = window.setInterval(() => {
      setStep((valor) => {
        if (valor >= total - 1) {
          setPlaying(false)
          return valor
        }
        const proximo = valor + 1
        setVisited((anterior) => (anterior.includes(proximo) ? anterior : [...anterior, proximo]))
        return proximo
      })
    }, 620 / speed)
    return () => window.clearInterval(intervalo)
  }, [playing, speed, total])

  useEffect(() => {
    if (ultimo && !finished) setFinished(true)
  }, [ultimo, finished])

  const acertos = useMemo(
    () => QUIZ.reduce((soma, pergunta, indice) => (answers[indice] === pergunta.correta ? soma + 1 : soma), 0),
    [answers],
  )

  const score = (finished ? 20 : 0) + (checked ? acertos * 10 : 0)

  const reiniciar = () => {
    setStep(0)
    setPlaying(false)
    setVisited([0])
    setAnswers([null, null, null])
    setChecked(false)
    setFinished(false)
    setPicked(null)
    setSemente(Date.now())
    setResetSignal((valor) => valor + 1)
  }

  const trocarAlgoritmo = (id: AlgoId) => {
    setAlgo(id)
    setStep(0)
    setPlaying(false)
    setVisited([0])
    setChecked(false)
    setFinished(false)
    setAnswers([null, null, null])
    setPicked(null)
  }

  const trocarTamanho = (n: number) => {
    setTamanho(n)
    setStep(0)
    setPlaying(false)
    setVisited([0])
    setChecked(false)
    setFinished(false)
    setPicked(null)
    setSemente(Date.now())
  }

  const escolher = (indice: number, opcao: number) => {
    if (checked) return
    setAnswers((anterior) => anterior.map((valor, i) => (i === indice ? opcao : valor)))
  }

  const aoSelecionar = useCallback((info: BarPick | null) => setPicked(info), [])
  const completas = answers.every((valor) => valor !== null)
  const info = ALGORITMOS[algo]
  const maiorPassos = Math.max(...comparacao.map((item) => item.passos), 1)

  return (
    <Layout>
      <div className="mb-5 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-end">
        <div>
          <span className="chip bg-brand-100 text-brand-700">Bloco A · Algoritmos e Programação</span>
          <h2 className="mt-2 text-2xl font-black text-slate-900 sm:text-3xl">{ovaConfig.tituloCurto}</h2>
          <p className="mt-1 max-w-2xl text-sm text-slate-600">{ovaConfig.subtitulo}</p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <ScorePill score={score} total={50} />
          <span className="chip bg-slate-100 text-slate-700">
            <BarChart3 size={13} aria-hidden="true" /> {visited.length}/{total} passos vistos
          </span>
          <RestartButton onClick={reiniciar} />
        </div>
      </div>

      <Card className="mb-4">
        <div className="flex flex-col gap-3">
          <div className="flex flex-wrap gap-2">
            {ORDEM_ALGORITMOS.map((id) => {
              const ativo = id === algo
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => trocarAlgoritmo(id)}
                  aria-pressed={ativo}
                  className={`rounded-xl border px-3 py-2 text-xs font-extrabold transition ${
                    ativo
                      ? 'border-transparent text-white shadow-lift'
                      : 'border-slate-200 bg-white text-slate-700 hover:border-brand-200 hover:bg-brand-50'
                  }`}
                  style={ativo ? { backgroundColor: ALGORITMOS[id].cor } : undefined}
                >
                  {ALGORITMOS[id].curto}
                </button>
              )
            })}
            <GhostButton onClick={() => trocarTamanho(tamanho)} className="ml-auto !px-3 !py-2 !text-xs">
              <Shuffle size={14} aria-hidden="true" /> Embaralhar
            </GhostButton>
          </div>
          <label className="flex items-center gap-3 text-xs font-bold text-slate-600">
            <span className="w-24 shrink-0">Tamanho da fila</span>
            <input
              type="range"
              min={8}
              max={24}
              value={tamanho}
              onChange={(event) => trocarTamanho(Number(event.target.value))}
              aria-label="Quantidade de barras"
              className="w-full max-w-xs accent-brand-600"
            />
            <span className="rounded-md bg-slate-100 px-2 py-0.5 text-slate-700">{tamanho}</span>
          </label>
        </div>
      </Card>

      <div className="grid gap-4 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-4">
          <Card className="overflow-hidden !p-0">
            <div className="relative h-[380px] w-full bg-[#0b1220] sm:h-[520px]">
              <BarsScene
                key={`${algo}-${tamanho}-${semente}`}
                itens={atual.itens}
                comparando={atual.comparando}
                trocando={atual.trocando}
                ordenados={atual.ordenados}
                destaque={atual.destaque}
                resetSignal={resetSignal}
                onPick={aoSelecionar}
              />

              <div className="pointer-events-none absolute inset-x-3 top-3 flex flex-wrap items-start justify-between gap-2">
                <div className="flex flex-wrap items-center gap-2">
                  <span
                    className="rounded-full px-3 py-1 text-[11px] font-extrabold text-white shadow-lift"
                    style={{ backgroundColor: info.cor }}
                  >
                    {info.curto} · passo {step + 1} de {total}
                  </span>
                  <span className="hidden rounded-full bg-slate-900/70 px-3 py-1 text-[11px] font-bold text-slate-300 ring-1 ring-slate-600/40 backdrop-blur sm:inline-flex">
                    <MousePointerClick size={12} className="mr-1" aria-hidden="true" /> clique nas barras
                  </span>
                </div>
                <div className="flex gap-2">
                  <span className="rounded-full bg-amber-400/15 px-3 py-1 text-[11px] font-extrabold text-amber-200 ring-1 ring-amber-300/40 backdrop-blur">
                    comparações {atual.comparacoes}
                  </span>
                  <span className="rounded-full bg-pink-400/15 px-3 py-1 text-[11px] font-extrabold text-pink-200 ring-1 ring-pink-300/40 backdrop-blur">
                    movimentos {atual.trocas}
                  </span>
                </div>
              </div>

              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#0b1220] via-[#0b1220]/85 to-transparent px-3 pb-3 pt-8">
                <div className="flex flex-wrap items-center gap-2">
                  <PrimaryButton
                    onClick={() => {
                      if (playing) {
                        setPlaying(false)
                        return
                      }
                      if (ultimo) irPara(0)
                      setPlaying(true)
                    }}
                    className="!px-3 !py-2 !text-xs"
                  >
                    {playing ? <Pause size={15} aria-hidden="true" /> : <Play size={15} aria-hidden="true" />}
                    {playing ? 'Pausar' : ultimo ? 'Reexibir' : 'Animar'}
                  </PrimaryButton>
                  <GhostButton
                    onClick={() => {
                      setPlaying(false)
                      irPara(step - 1)
                    }}
                    disabled={step === 0}
                    aria-label="Passo anterior"
                    className="!border-slate-600 !bg-slate-800 !px-2.5 !py-2 !text-slate-200 hover:!bg-slate-700 hover:!text-white"
                  >
                    <ChevronLeft size={16} aria-hidden="true" />
                  </GhostButton>
                  <GhostButton
                    onClick={() => {
                      setPlaying(false)
                      irPara(step + 1)
                    }}
                    disabled={ultimo}
                    aria-label="Próximo passo"
                    className="!border-slate-600 !bg-slate-800 !px-2.5 !py-2 !text-slate-200 hover:!bg-slate-700 hover:!text-white"
                  >
                    <ChevronRight size={16} aria-hidden="true" />
                  </GhostButton>

                  <label className="ml-auto inline-flex items-center gap-1.5 rounded-xl border border-slate-600 bg-slate-800/90 px-2.5 py-2 text-[11px] font-bold text-slate-200">
                    <Gauge size={14} aria-hidden="true" />
                    <span className="sr-only">Velocidade da animação</span>
                    <select
                      value={speed}
                      onChange={(event) => setSpeed(Number(event.target.value))}
                      className="bg-transparent text-[11px] font-bold text-white outline-none"
                    >
                      <option value={0.5}>0,5x</option>
                      <option value={1}>1x</option>
                      <option value={1.75}>1,75x</option>
                    </select>
                  </label>

                  <button
                    type="button"
                    onClick={() => setResetSignal((valor) => valor + 1)}
                    aria-label="Centralizar câmera"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-slate-600 bg-slate-800 px-2.5 py-2 text-[11px] font-bold text-slate-200 transition hover:bg-slate-700"
                  >
                    <Camera size={14} aria-hidden="true" /> Centralizar
                  </button>
                </div>

                <input
                  type="range"
                  min={0}
                  max={total - 1}
                  value={step}
                  onChange={(event) => {
                    setPlaying(false)
                    irPara(Number(event.target.value))
                  }}
                  aria-label="Passo da animação"
                  className="mt-3 w-full accent-sky-400"
                />
              </div>
            </div>

            {picked ? (
              <div className="flex items-start gap-3 border-t border-slate-200 bg-slate-50 px-4 py-3">
                <span className="mt-0.5 grid h-8 w-8 shrink-0 place-items-center rounded-lg bg-brand-100 text-brand-700">
                  <Sparkles size={16} aria-hidden="true" />
                </span>
                <div className="min-w-0">
                  <p className="text-sm font-extrabold text-slate-900">{picked.titulo}</p>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">{picked.texto}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setPicked(null)}
                  aria-label="Fechar informação"
                  className="ml-auto shrink-0 rounded-lg p-1 text-slate-400 transition hover:bg-slate-200 hover:text-slate-700"
                >
                  ✕
                </button>
              </div>
            ) : null}
          </Card>

          <Card>
            <SectionTitle icon={<Scale size={18} />} title="Corrida dos algoritmos" hint="Mesma fila, mesma semente" />
            <div className="space-y-2">
              {comparacao.map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => trocarAlgoritmo(item.id)}
                  className={`w-full rounded-xl border px-3 py-2 text-left transition ${
                    item.id === algo ? 'border-brand-300 bg-brand-50' : 'border-slate-200 bg-white hover:border-brand-200'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2 text-xs font-extrabold text-slate-800">
                    <span className="flex items-center gap-2">
                      <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: ALGORITMOS[item.id].cor }} />
                      {ALGORITMOS[item.id].nome}
                    </span>
                    <span className="text-slate-500">
                      {item.comparacoes} comparações · {item.trocas} movimentos
                    </span>
                  </div>
                  <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-slate-200">
                    <div
                      className="h-full rounded-full transition-all"
                      style={{ width: `${Math.round((item.passos / maiorPassos) * 100)}%`, backgroundColor: ALGORITMOS[item.id].cor }}
                    />
                  </div>
                </button>
              ))}
            </div>
            <p className="mt-3 text-[11px] font-semibold leading-relaxed text-slate-500">
              A barra mostra quantos passos cada algoritmo precisa para ordenar exatamente a mesma fila. Menos passos não
              significam sempre menos trabalho: o Merge Sort faz mais cópias, mas compara bem menos.
            </p>
            <div className="mt-3">
              <Progress value={visited.length} max={total} label="Passos explorados neste algoritmo" />
            </div>
          </Card>
        </div>

        <div className="space-y-4">
          <Card>
            <div className="mb-2 flex items-center justify-between gap-2">
              <span className="chip" style={{ backgroundColor: `${info.cor}22`, color: '#0f172a' }}>
                {info.nome}
              </span>
              <span className="text-[11px] font-bold text-slate-400">
                Passo {step + 1} de {total}
              </span>
            </div>
            <h3 className="text-lg font-black leading-tight text-slate-900">
              {ultimo ? 'Fila ordenada!' : atual.descricao}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-slate-600">{info.ideia}</p>

            <div className="mt-3 grid grid-cols-2 gap-2">
              <StatBox label="Comparações até aqui" value={String(atual.comparacoes)} />
              <StatBox label="Movimentos até aqui" value={String(atual.trocas)} tone="good" />
            </div>

            <div className="mt-3">
              <Hint>
                <span className="inline-flex items-start gap-1.5">
                  <Lightbulb size={14} className="mt-0.5 shrink-0" aria-hidden="true" /> {info.dica}
                </span>
              </Hint>
            </div>

            <p className="mt-3 flex items-center gap-1.5 text-[11px] font-bold text-slate-500">
              <ArrowLeftRight size={13} aria-hidden="true" /> Custo estimado: {info.complexidade}
            </p>

            {ultimo ? (
              <div className="mt-3">
                <Feedback status="correct" title="Ordenação concluída!">
                  Você acompanhou {atual.comparacoes} comparações e {atual.trocas} movimentos. Troque de algoritmo para
                  comparar o mesmo vetor e depois responda ao quiz.
                </Feedback>
              </div>
            ) : null}
          </Card>

          <Card>
            <SectionTitle icon={<BarChart3 size={18} />} title="Como ler a cena" hint="Cores e alturas têm significado" />
            <ul className="space-y-2 text-xs font-semibold text-slate-600">
              <li className="flex items-center gap-2">
                <span className="h-3 w-6 rounded" style={{ backgroundColor: '#38bdf8' }} /> altura = valor da barra
              </li>
              <li className="flex items-center gap-2">
                <span className="h-3 w-6 rounded" style={{ backgroundColor: '#facc15' }} /> amarelo = comparação em andamento
              </li>
              <li className="flex items-center gap-2">
                <span className="h-3 w-6 rounded" style={{ backgroundColor: '#f472b6' }} /> rosa = troca ou escrita
              </li>
              <li className="flex items-center gap-2">
                <span className="h-3 w-6 rounded" style={{ backgroundColor: '#fb923c' }} /> laranja = pivô (Quick Sort)
              </li>
              <li className="flex items-center gap-2">
                <span className="h-3 w-6 rounded" style={{ backgroundColor: '#34d399' }} /> verde = posição definitiva
              </li>
            </ul>
          </Card>

          <Card>
            <SectionTitle icon={<Trophy size={18} />} title="Quiz da ordenação" hint="Liberado ao final da execução" />
            {!ultimo ? (
              <p className="rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-4 text-center text-xs font-semibold text-slate-500">
                Execute a ordenação até o fim (ou arraste o controle até o último passo) para liberar as três perguntas.
              </p>
            ) : (
              <div className="space-y-4">
                {QUIZ.map((pergunta, indice) => (
                  <fieldset key={pergunta.pergunta}>
                    <legend className="text-sm font-extrabold text-slate-800">
                      {indice + 1}. {pergunta.pergunta}
                    </legend>
                    <div className="mt-2 grid gap-1.5">
                      {pergunta.opcoes.map((opcao, opcaoIndice) => {
                        const marcada = answers[indice] === opcaoIndice
                        const certa = pergunta.correta === opcaoIndice
                        const estilo = checked
                          ? certa
                            ? 'border-emerald-300 bg-emerald-50 text-emerald-800'
                            : marcada
                              ? 'border-rose-300 bg-rose-50 text-rose-800'
                              : 'border-slate-200 bg-white text-slate-500'
                          : marcada
                            ? 'border-brand-400 bg-brand-50 text-brand-800'
                            : 'border-slate-200 bg-white text-slate-700 hover:border-brand-200 hover:bg-brand-50/60'
                        return (
                          <button
                            key={opcao}
                            type="button"
                            onClick={() => escolher(indice, opcaoIndice)}
                            aria-pressed={marcada}
                            disabled={checked}
                            className={`rounded-lg border px-3 py-2 text-left text-xs font-bold transition disabled:cursor-default ${estilo}`}
                          >
                            {opcao}
                            {checked && certa ? ' ✓' : checked && marcada ? ' ✗' : ''}
                          </button>
                        )
                      })}
                    </div>
                    {checked ? <p className="mt-1.5 text-[11px] text-slate-500">{pergunta.explicacao}</p> : null}
                  </fieldset>
                ))}

                {!checked ? (
                  <PrimaryButton onClick={() => setChecked(true)} disabled={!completas} className="w-full">
                    Conferir respostas
                  </PrimaryButton>
                ) : (
                  <Feedback status={acertos === QUIZ.length ? 'correct' : acertos >= 2 ? 'info' : 'wrong'}>
                    Você acertou {acertos} de {QUIZ.length}. {acertos === QUIZ.length ? 'Missão cumprida!' : 'Teste outro algoritmo e tente de novo.'}
                  </Feedback>
                )}
              </div>
            )}
          </Card>
        </div>
      </div>
    </Layout>
  )
}
