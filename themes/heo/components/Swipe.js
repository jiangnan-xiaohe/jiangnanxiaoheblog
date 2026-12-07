import { useEffect, useId, useRef, useState } from 'react'

/**
 * 一个swipe组件
 * 垂直方向，定时滚动
 * @param {*} param0
 * @returns
 */
export function Swipe({ items, interval = 3000 }) {
  const [activeIndex, setActiveIndex] = useState(0)
  const [expandedNotice, setExpandedNotice] = useState(null)
  const dialogRef = useRef(null)
  const dialogTitleId = useId()
  const currentIndex = activeIndex % items.length

  useEffect(() => {
    if (items.length < 2 || expandedNotice) return
    const timer = setInterval(() => {
      // 函数式 setState，避免把 activeIndex 放进依赖数组导致每秒重建 interval
      setActiveIndex(prev => (prev + 1) % items.length)
    }, interval)
    return () => clearInterval(timer)
  }, [items.length, interval, expandedNotice])

  return (
    <div className='h-full relative w-full overflow-hidden'>
      {items.map((item, index) => {
        const active = index === currentIndex
        const className = `whitespace-nowrap absolute top-0 bottom-0 w-full h-full flex justify-center items-center transform transition-transform duration-500 ${
          active
            ? 'translate-y-0 slide-in'
            : 'translate-y-full slide-out pointer-events-none'
        }`
        const title = (
          <span className='block w-full min-w-0 truncate text-center md:w-auto md:min-w-max md:overflow-visible'>
            {item.highlight && <span className='highlight-dot' aria-hidden='true' />}
            <span className={item.highlight ? 'highlight-text' : ''}>{item.title}</span>
          </span>
        )

        const isInternal =
          typeof item.url === 'string' && item.url.startsWith('/')
        return item.url ? (
          <a
            key={index}
            href={item.url}
            target={isInternal ? '_self' : '_blank'}
            rel={isInternal ? undefined : 'noopener noreferrer'}
            tabIndex={active ? 0 : -1}
            aria-hidden={!active}
            className={className}
          >
            {title}
          </a>
        ) : (
          <button
            key={index}
            type='button'
            tabIndex={active ? 0 : -1}
            aria-hidden={!active}
            aria-haspopup='dialog'
            className={className}
            onClick={() => {
              setExpandedNotice(item)
              dialogRef.current?.showModal()
            }}
          >
            {title}
          </button>
        )
      })}

      <dialog
        ref={dialogRef}
        aria-labelledby={dialogTitleId}
        onClose={() => setExpandedNotice(null)}
        className='w-[calc(100%-2rem)] max-w-lg max-h-[80vh] overflow-y-auto rounded-xl p-5 bg-[var(--heo-color-card)] dark:bg-[var(--heo-color-card-dark)] text-[var(--heo-color-text)] dark:text-white backdrop:bg-black/50 cursor-auto'
      >
        <form method='dialog' className='flex justify-end'>
          <button
            type='submit'
            aria-label='Close notification'
            className='w-10 h-10 text-2xl'
          >
            ×
          </button>
        </form>
        <p id={dialogTitleId} className='whitespace-pre-wrap break-words'>
          {expandedNotice?.title}
        </p>
      </dialog>

      <style jsx>{`
        .slide-in {
          animation-name: slide-in;
          animation-duration: 0.5s;
          animation-fill-mode: forwards;
        }

        .slide-out {
          animation-name: slide-out;
          animation-duration: 0.5s;
          animation-fill-mode: forwards;
        }

        @keyframes slide-in {
          from {
            transform: translateY(100%);
          }
          to {
            transform: translateY(0);
          }
        }

        .highlight-text {
          color: var(--heo-color-primary);
        }

        /* 夜间模式：文字、小圆点和呼吸圈都改白色。
           必须用 :global(.dark)，styled-jsx 会给普通选择器加作用域后缀，
           直接写 html.dark / body.dark 匹配不到，之前那版就是这么失效的 */
        :global(.dark) .highlight-text {
          color: #fff;
        }

        :global(.dark) .highlight-dot {
          background: #fff;
        }

        :global(.dark) .highlight-dot::after {
          border-color: #fff;
        }

        .highlight-dot {
          display: inline-block;
          width: 7px;
          height: 7px;
          border-radius: 9999px;
          background: var(--heo-color-primary);
          margin-right: 8px;
          vertical-align: middle;
          position: relative;
        }

        @media (prefers-reduced-motion: no-preference) {
          .highlight-dot::after {
            content: '';
            position: absolute;
            inset: -4px;
            border-radius: 9999px;
            border: 1px solid var(--heo-color-primary);
            animation: dot-ping 2.2s cubic-bezier(0, 0, 0.2, 1) infinite;
          }
        }

        @keyframes dot-ping {
          0% {
            transform: scale(0.6);
            opacity: 0.9;
          }
          80%,
          100% {
            transform: scale(1.7);
            opacity: 0;
          }
        }

        @keyframes slide-out {
          from {
            transform: translateY(0);
          }
          to {
            transform: translateY(-100%);
          }
        }
      `}</style>
    </div>
  )
}

export default Swipe
