// eslint-disable-next-line @next/next/no-document-import-in-page
import BLOG from '@/blog.config'
import Document, { Head, Html, Main, NextScript } from 'next/document'

const isLocalFontAwesome = BLOG.FONT_AWESOME?.startsWith(
  '/vendor/fontawesome/'
)

// 预先设置深色模式的脚本内容
const darkModeScript = `
(function() {
  const darkMode = localStorage.getItem('darkMode')

  const prefersDark =
    window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches

  const defaultAppearance = '${BLOG.APPEARANCE || 'auto'}'

  let shouldBeDark = darkMode === 'true' || darkMode === 'dark'

  if (darkMode === null) {
    if (defaultAppearance === 'dark') {
      shouldBeDark = true
    } else if (defaultAppearance === 'auto') {
      // 检查是否在深色模式时间范围内
      const date = new Date()
      const hours = date.getHours()
      const darkTimeStart = ${BLOG.APPEARANCE_DARK_TIME ? BLOG.APPEARANCE_DARK_TIME[0] : 18}
      const darkTimeEnd = ${BLOG.APPEARANCE_DARK_TIME ? BLOG.APPEARANCE_DARK_TIME[1] : 6}
      
      shouldBeDark = prefersDark || (hours >= darkTimeStart || hours < darkTimeEnd)
    }
  }
  
  // 立即设置 html 元素的类
  document.documentElement.classList.add(shouldBeDark ? 'dark' : 'light')
})()
`

class MyDocument extends Document {
  static async getInitialProps(ctx) {
    const initialProps = await Document.getInitialProps(ctx)
    return { ...initialProps }
  }

  render() {
    return (
      <Html lang={BLOG.LANG}>
        <Head>
          <link rel='preconnect' href='https://images.unsplash.com' />
          <link rel='dns-prefetch' href='//images.unsplash.com' />

          {/* 预加载字体 */}
          {BLOG.FONT_AWESOME && (
            <>
              {isLocalFontAwesome && (
                <>
                  <link
                    rel='preload'
                    href='/vendor/fontawesome/webfonts/fa-solid-900.woff2'
                    as='font'
                    type='font/woff2'
                    crossOrigin='anonymous'
                  />
                  <link
                    rel='preload'
                    href='/vendor/fontawesome/webfonts/fa-regular-400.woff2'
                    as='font'
                    type='font/woff2'
                    crossOrigin='anonymous'
                  />
                  <link
                    rel='preload'
                    href='/vendor/fontawesome/webfonts/fa-brands-400.woff2'
                    as='font'
                    type='font/woff2'
                    crossOrigin='anonymous'
                  />
                </>
              )}
              <style
                dangerouslySetInnerHTML={{
                  __html:
                    '.fa,.fas,.far,.fab,.fa-solid,.fa-regular,.fa-brands{display:inline-flex;width:1.25em;min-width:1.25em;height:1em;align-items:center;justify-content:center;text-align:center;line-height:1}'
                }}
              />
              <link
                id='font-awesome-css'
                rel='preload'
                as='style'
                href={BLOG.FONT_AWESOME}
              />
              <script
                dangerouslySetInnerHTML={{
                  __html:
                    "requestAnimationFrame(function(){var l=document.getElementById('font-awesome-css');if(l)l.rel='stylesheet'})"
                }}
              />
              <noscript>
                <link rel='stylesheet' href={BLOG.FONT_AWESOME} />
              </noscript>
            </>
          )}

          {/* 网站字体：异步加载，不阻塞首屏渲染。做法：先 preload 取回 CSS 文件，
              等 window load 后再把 rel 切成 stylesheet（文件已在缓存里，切换是即时的，最终字体不变）。
              之前 5 个外部字体样式表（含 105KB 的文楷粗体，实测 1.8s）都是 render-blocking。
              不用 media=print + onLoad 的写法，避免 CSS 在 React 水合前加载完导致 onLoad 丢失、字体一直不生效。 */}
          <link rel='preconnect' href='https://fonts.googleapis.com' />
          <link
            rel='preconnect'
            href='https://fonts.gstatic.com'
            crossOrigin='anonymous'
          />
          <link rel='preconnect' href='https://npm.elemecdn.com' />
          {Array.isArray(BLOG.FONT_URL)
            ? BLOG.FONT_URL.filter(Boolean).map(url => (
                <link
                  key={url}
                  rel='preload'
                  as='style'
                  href={url}
                  data-font-async='true'
                />
              ))
            : BLOG.FONT_URL && (
                <link
                  rel='preload'
                  as='style'
                  href={BLOG.FONT_URL}
                  data-font-async='true'
                />
              )}
          <noscript>
            {Array.isArray(BLOG.FONT_URL)
              ? BLOG.FONT_URL.filter(Boolean).map(url => (
                  <link key={url} rel='stylesheet' href={url} />
                ))
              : BLOG.FONT_URL && (
                  <link rel='stylesheet' href={BLOG.FONT_URL} />
                )}
          </noscript>
          {/* 霞鹜文楷粗体：字体包 style.css 里 @import 的 lxgwenkai-bold.css 是 404（文件名少了个 w），单独补正确的 lxgwwenkai-bold.css，否则粗体标题回落到系统字体 */}
          {(Array.isArray(BLOG.FONT_URL)
            ? BLOG.FONT_URL
            : [BLOG.FONT_URL]
          ).some(
            url =>
              typeof url === 'string' &&
              url.includes('lxgw-wenkai-webfont')
          ) && (
            <link
              rel='preload'
              as='style'
              href='https://npm.elemecdn.com/lxgw-wenkai-webfont@1.6.0/lxgwwenkai-bold.css'
              data-font-async='true'
            />
          )}

          {/* 字体样式表在页面 load 后生效（见上方注释）；load 已触发时立即生效 */}
          <script
            dangerouslySetInnerHTML={{
              __html:
                "function __applyAsyncFonts(){document.querySelectorAll('link[data-font-async]').forEach(function(l){l.rel='stylesheet'})}if(document.readyState==='complete'){__applyAsyncFonts()}else{window.addEventListener('load',__applyAsyncFonts)}setTimeout(__applyAsyncFonts,2500)"
            }}
          />

          {/* 预先设置深色模式，避免闪烁 */}
          <script dangerouslySetInnerHTML={{ __html: darkModeScript }} />
        </Head>

        <body>
          <Main />
          <NextScript />
        </body>
      </Html>
    )
  }
}

export default MyDocument
