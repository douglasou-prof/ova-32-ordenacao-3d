import { useEffect, useRef } from 'react'
import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { makeLabel } from './textSprite'
import type { Barra } from './sorts'

export type BarPick = { titulo: string; texto: string }

type Props = {
  itens: Barra[]
  comparando: number[]
  trocando: number[]
  ordenados: number[]
  destaque?: number[]
  resetSignal: number
  onPick?: (info: BarPick | null) => void
}

type Estado = {
  itens: Barra[]
  comparando: number[]
  trocando: number[]
  ordenados: number[]
  destaque: number[]
}

const ESPACO = 0.92
const ALTURA_MAX = 9.5
const COR_COMPARA = new THREE.Color('#facc15')
const COR_TROCA = new THREE.Color('#f472b6')
const COR_DESTAQUE = new THREE.Color('#fb923c')
const COR_ORDENADO = new THREE.Color('#34d399')

function slotX(indice: number, total: number) {
  return (indice - (total - 1) / 2) * ESPACO
}

export function BarsScene({ itens, comparando, trocando, ordenados, destaque = [], resetSignal, onPick }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const estadoRef = useRef<Estado>({ itens, comparando, trocando, ordenados, destaque })
  const resetRef = useRef(resetSignal)
  const pickRef = useRef(onPick)
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null)
  const controlsRef = useRef<OrbitControls | null>(null)

  estadoRef.current = { itens, comparando, trocando, ordenados, destaque }
  pickRef.current = onPick
  resetRef.current = resetSignal

  useEffect(() => {
    const container = containerRef.current
    if (!container) return

    const cena = new THREE.Scene()
    cena.background = new THREE.Color('#0b1220')
    cena.fog = new THREE.Fog('#0b1220', 45, 95)

    const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 220)
    const controles = new OrbitControls(camera, container)
    controles.enableDamping = true
    controles.dampingFactor = 0.08
    controles.enablePan = false
    controles.minDistance = 10
    controles.maxDistance = 52
    controles.maxPolarAngle = Math.PI * 0.48
    controles.target.set(0, 3.2, 0)
    cameraRef.current = camera
    controlsRef.current = controles

    const renderer = new THREE.WebGLRenderer({ antialias: true })
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
    renderer.shadowMap.enabled = true
    renderer.shadowMap.type = THREE.PCFSoftShadowMap
    container.appendChild(renderer.domElement)
    renderer.domElement.style.display = 'block'
    renderer.domElement.style.width = '100%'
    renderer.domElement.style.height = '100%'
    renderer.domElement.style.touchAction = 'none'

    cena.add(new THREE.HemisphereLight(0xcfe8ff, 0x0f172a, 0.95))
    const luz = new THREE.DirectionalLight(0xffffff, 1.7)
    luz.position.set(12, 24, 14)
    luz.castShadow = true
    luz.shadow.mapSize.set(1024, 1024)
    luz.shadow.camera.left = -24
    luz.shadow.camera.right = 24
    luz.shadow.camera.top = 24
    luz.shadow.camera.bottom = -24
    cena.add(luz)
    const luz2 = new THREE.PointLight(0x7dd3fc, 45, 70)
    luz2.position.set(-14, 9, 12)
    cena.add(luz2)

    const piso = new THREE.Mesh(
      new THREE.PlaneGeometry(100, 60),
      new THREE.MeshStandardMaterial({ color: 0x0f172a, roughness: 0.92, metalness: 0.08 }),
    )
    piso.rotation.x = -Math.PI / 2
    piso.receiveShadow = true
    cena.add(piso)

    const grade = new THREE.GridHelper(80, 80, 0x1d4ed8, 0x1e293b)
    grade.position.y = 0.002
    ;(grade.material as THREE.Material).transparent = true
    ;(grade.material as THREE.Material).opacity = 0.35
    cena.add(grade)

    const geometria = new THREE.BoxGeometry(1, 1, 1)
    geometria.translate(0, 0.5, 0)
    const material = new THREE.MeshStandardMaterial({ roughness: 0.35, metalness: 0.2 })

    const total = Math.max(1, itens.length)
    const barras = new THREE.InstancedMesh(geometria, material, total)
    barras.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    barras.castShadow = true
    barras.receiveShadow = true
    cena.add(barras)

    const brilhoGeo = new THREE.BoxGeometry(1.14, 1, 1.14)
    brilhoGeo.translate(0, 0.5, 0)
    const brilhoMat = new THREE.MeshBasicMaterial({
      color: 0xfff3b0,
      transparent: true,
      opacity: 0.3,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    })
    const brilho = new THREE.InstancedMesh(brilhoGeo, brilhoMat, 3)
    brilho.instanceMatrix.setUsage(THREE.DynamicDrawUsage)
    cena.add(brilho)

    // Uma barra por identificador: o rótulo acompanha a barra, não a posição.
    const rotulos = itens.map((item) => {
      const sprite = makeLabel(String(item.valor), {
        fontSize: 58,
        scale: 0.0062,
        bg: 'rgba(15,23,42,0.72)',
        color: '#e2e8f0',
        radius: 18,
      })
      sprite.position.set(0, 0.5, 0.62)
      cena.add(sprite)
      return sprite
    })

    const maiorValor = Math.max(...itens.map((item) => item.valor), 1)
    const posicoes = itens.map((_, id) => new THREE.Vector3(slotX(id, total), 0, 0))
    const alturas = itens.map((item) => Math.max(0.25, (item.valor / maiorValor) * ALTURA_MAX))
    const cores = itens.map(() => new THREE.Color('#38bdf8'))
    itens.forEach((item, id) => {
      cores[id].setHSL(0.55 + (item.valor / maiorValor) * 0.33, 0.72, 0.55)
    })

    const baseZ = 16 + total * 0.3
    const posCamera = new THREE.Vector3(0, 10, baseZ)
    const alvoCamera = new THREE.Vector3(0, 3.4, 0)
    camera.position.copy(posCamera)
    controles.target.copy(alvoCamera)
    controles.update()

    camera.position.copy(posCamera)
    const matriz = new THREE.Matrix4()
    const cor = new THREE.Color()
    const raycaster = new THREE.Raycaster()
    const ponteiro = new THREE.Vector2()
    let quadro = 0

    const redimensionar = () => {
      const largura = container.clientWidth || 1
      const altura = container.clientHeight || 1
      camera.aspect = largura / altura
      camera.updateProjectionMatrix()
      const escala = camera.aspect >= 1.25 ? 1 : Math.min(1.85, 1.25 / camera.aspect)
      posCamera.set(0, 10 * escala, baseZ * escala)
      renderer.setSize(largura, altura, false)
    }
    redimensionar()
    const observador = new ResizeObserver(redimensionar)
    observador.observe(container)

    const aoClicar = (evento: PointerEvent) => {
      const retangulo = renderer.domElement.getBoundingClientRect()
      ponteiro.x = ((evento.clientX - retangulo.left) / retangulo.width) * 2 - 1
      ponteiro.y = -((evento.clientY - retangulo.top) / retangulo.height) * 2 + 1
      raycaster.setFromCamera(ponteiro, camera)
      const colisao = raycaster.intersectObject(barras, false)[0]
      if (!colisao || colisao.instanceId === undefined) {
        pickRef.current?.(null)
        return
      }
      const estado = estadoRef.current
      const slot = estado.itens.findIndex((item) => item.id === colisao.instanceId)
      if (slot < 0) return
      const item = estado.itens[slot]
      const situacao = estado.trocando.includes(slot)
        ? 'Sendo trocada agora'
        : estado.comparando.includes(slot)
          ? 'Sendo comparada agora'
          : estado.destaque.includes(slot)
            ? 'Elemento de referência (pivô)'
            : estado.ordenados.includes(slot)
              ? 'Já está na posição definitiva'
              : 'Aguardando a vez'
      pickRef.current?.({
        titulo: `Barra ${item.valor} · posição ${slot + 1}`,
        texto: `${situacao}. A altura da barra representa o valor e a posição no chão representa o índice na fila.`,
      })
    }
    renderer.domElement.addEventListener('pointerdown', aoClicar)

    const animar = () => {
      quadro = requestAnimationFrame(animar)
      const estado = estadoRef.current
      const totalAtual = estado.itens.length
      const slotPorId = new Map<number, number>()
      estado.itens.forEach((item, slot) => slotPorId.set(item.id, slot))

      let brilhoIndice = 0
      estado.itens.forEach((item, slot) => {
        const id = item.id
        if (!posicoes[id] || !rotulos[id]) return
        const alvoX = slotX(slot, totalAtual)
        posicoes[id].x += (alvoX - posicoes[id].x) * 0.2

        const ehTroca = estado.trocando.includes(slot)
        const ehComparacao = estado.comparando.includes(slot)
        const ehDestaque = estado.destaque.includes(slot)
        const ehOrdenado = estado.ordenados.includes(slot)

        if (ehTroca) cor.copy(COR_TROCA)
        else if (ehComparacao) cor.copy(COR_COMPARA)
        else if (ehDestaque) cor.copy(COR_DESTAQUE)
        else if (ehOrdenado) cor.copy(COR_ORDENADO)
        else cor.setHSL(0.55 + (item.valor / maiorValor) * 0.33, 0.72, 0.55)
        cores[id].lerp(cor, 0.25)

        matriz.makeScale(0.66, alturas[id], 0.66)
        matriz.setPosition(posicoes[id].x, 0, 0)
        barras.setMatrixAt(id, matriz)
        barras.setColorAt(id, cores[id])

        rotulos[id].position.x = posicoes[id].x

        if ((ehTroca || ehComparacao || ehDestaque) && brilhoIndice < 3) {
          matriz.makeScale(0.66, alturas[id], 0.66)
          matriz.setPosition(posicoes[id].x, 0, 0)
          brilho.setMatrixAt(brilhoIndice, matriz)
          brilhoIndice += 1
        }
      })
      barras.instanceMatrix.needsUpdate = true
      if (barras.instanceColor) barras.instanceColor.needsUpdate = true
      brilho.count = brilhoIndice
      brilho.instanceMatrix.needsUpdate = true

      camera.position.lerp(posCamera, 0.08)
      controles.target.lerp(alvoCamera, 0.08)
      controles.update()
      renderer.render(cena, camera)
    }
    animar()

    return () => {
      cancelAnimationFrame(quadro)
      observador.disconnect()
      renderer.domElement.removeEventListener('pointerdown', aoClicar)
      controles.dispose()
      geometria.dispose()
      brilhoGeo.dispose()
      brilhoMat.dispose()
      material.dispose()
      rotulos.forEach((sprite) => {
        const textura = sprite.userData.texture as THREE.Texture | undefined
        textura?.dispose()
        ;(sprite.material as THREE.SpriteMaterial).dispose()
      })
      piso.geometry.dispose()
      ;(piso.material as THREE.Material).dispose()
      grade.geometry.dispose()
      ;(grade.material as THREE.Material).dispose()
      renderer.dispose()
      if (renderer.domElement.parentElement === container) container.removeChild(renderer.domElement)
    }
    // A cena é criada uma vez; os passos chegam pelo estadoRef.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    const camera = cameraRef.current
    const controles = controlsRef.current
    if (!camera || !controles) return
    const escala = camera.aspect >= 1.25 ? 1 : Math.min(1.85, 1.25 / camera.aspect)
    camera.position.set(0, 10 * escala, (16 + itens.length * 0.3) * escala)
    controles.target.set(0, 3.4, 0)
    controles.update()
  }, [resetSignal, itens.length])

  return (
    <div
      ref={containerRef}
      className="h-full w-full"
      role="img"
      aria-label="Cena 3D com as barras do algoritmo de ordenação"
    />
  )
}
