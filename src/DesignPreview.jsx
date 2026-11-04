import { useState } from 'react'
import './DesignPreview.css'

const directions = [
  {
    id: 'studio',
    name: '深色游戏工作室',
    description: '深色画布与鲜明层次，突出游戏设计和交互作品。',
    recommended: true,
  },
  {
    id: 'minimal',
    name: '浅色极简',
    description: '清爽留白与简洁网格，让项目内容更容易阅读。',
  },
  {
    id: 'editorial',
    name: '暖色杂志',
    description: '暖色纸感与编辑式排版，呈现更有个性的创作气质。',
  },
]

export default function DesignPreview() {
  const [selectedId, setSelectedId] = useState('studio')
  const [viewport, setViewport] = useState('desktop')
  const selected = directions.find((direction) => direction.id === selectedId)
  const previewUrl = `/?style=${selectedId}`

  return (
    <div className="design-preview">
      <header className="dp-header">
        <div className="dp-heading-row">
          <div className="dp-heading">
            <span className="dp-eyebrow">Zhouzhou Ji · Portfolio</span>
            <h1>选一个喜欢的方向</h1>
          </div>
          <a
            className="dp-open-link"
            href={previewUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`在新标签中打开${selected.name}完整预览`}
          >
            打开完整预览 <span aria-hidden="true">↗</span>
          </a>
        </div>

        <div className="dp-directions" role="group" aria-label="视觉风格">
          {directions.map((direction) => (
            <button
              className="dp-direction"
              key={direction.id}
              type="button"
              aria-pressed={selectedId === direction.id}
              onClick={() => setSelectedId(direction.id)}
            >
              <span className="dp-direction-heading">
                <span className={`dp-swatch dp-swatch-${direction.id}`} aria-hidden="true" />
                <span>{direction.name}</span>
                {direction.recommended && <span className="dp-recommended">推荐</span>}
                <span className="dp-selected-mark" aria-hidden="true">✓</span>
              </span>
              <span className="dp-description">{direction.description}</span>
            </button>
          ))}
        </div>

        <div className="dp-preview-toolbar">
          <p className="dp-current" aria-live="polite" aria-atomic="true">
            正在预览 <strong>{selected.name}</strong>
          </p>
          <div className="dp-viewports" role="group" aria-label="预览宽度">
            <button
              type="button"
              aria-pressed={viewport === 'desktop'}
              onClick={() => setViewport('desktop')}
            >
              桌面
            </button>
            <button
              type="button"
              aria-pressed={viewport === 'mobile'}
              onClick={() => setViewport('mobile')}
            >
              手机
            </button>
          </div>
        </div>
      </header>

      <main className="dp-stage" aria-label="作品集预览">
        <div className={`dp-frame-shell dp-frame-${viewport}`}>
          <iframe
            className="dp-frame"
            key={selectedId}
            src={previewUrl}
            title={`${selected.name}作品集预览`}
          />
        </div>
      </main>
    </div>
  )
}
