import { siteConfig } from '@/lib/config'
import { useRef, useState } from 'react'
import { handleEmailClick } from '@/lib/plugins/mailEncrypt'

/**
 * 社交联系方式按钮组
 * @returns {JSX.Element}
 * @constructor
 */
const SocialButton = () => {
  const CONTACT_GITHUB = siteConfig('CONTACT_GITHUB')
  const CONTACT_ORCID = siteConfig('CONTACT_ORCID')
  const CONTACT_CSDN = siteConfig('CONTACT_CSDN')
  const CONTACT_JUEJIN = siteConfig('CONTACT_JUEJIN')
  const CONTACT_TWITTER = siteConfig('CONTACT_TWITTER')
  const CONTACT_TELEGRAM = siteConfig('CONTACT_TELEGRAM')
  const CONTACT_LINKEDIN = siteConfig('CONTACT_LINKEDIN')
  const CONTACT_WEIBO = siteConfig('CONTACT_WEIBO')
  const CONTACT_INSTAGRAM = siteConfig('CONTACT_INSTAGRAM')
  const CONTACT_EMAIL = siteConfig('CONTACT_EMAIL')
  const ENABLE_RSS = siteConfig('ENABLE_RSS')
  const CONTACT_BILIBILI = siteConfig('CONTACT_BILIBILI')
  const CONTACT_YOUTUBE = siteConfig('CONTACT_YOUTUBE')

  const emailIcon = useRef(null)
  const [showXiaohongshuQR, setShowXiaohongshuQR] = useState(false)
  const [showDouyinQR, setShowDouyinQR] = useState(false)
  const iconClass =
    'transform hover:scale-125 duration-150 dark:hover:text-[var(--heo-color-accent)] hover:text-[var(--heo-color-primary)]'

  return (
    <div className='w-full justify-center flex-wrap flex'>
      <div className='space-x-8 text-3xl text-gray-600 dark:text-gray-300 '>
        <a
          title='咨询服务'
          href='/consulting'
          className='relative inline-flex transform transition-transform duration-150 hover:scale-125'
        >
          <span className='absolute inset-0 rounded-full bg-orange-400 opacity-60 motion-safe:animate-ping' />
          <span className='absolute -inset-1 rounded-full bg-gradient-to-r from-amber-400 via-rose-500 to-violet-500 opacity-40 blur-md motion-safe:animate-pulse' />
          <i
            className='fas fa-comments relative'
            style={{
              background:
                'linear-gradient(135deg,#f59e0b,#ef4444,#8b5cf6)',
              WebkitBackgroundClip: 'text',
              backgroundClip: 'text',
              color: 'transparent'
            }}
          />
        </a>

                  <a
                    target='_blank'
                    rel='noreferrer'
                    title='闲鱼'
                    href='https://m.tb.cn/h.jqrWBaU?tk=f6tN6iqdGqs'
                    className='transform transition-transform duration-150 hover:scale-125'
                  >
                    <img
                      src='/images/xianyu.png'
                      alt='闲鱼'
                      className='inline-block hover:opacity-80'
                      style={{ width: '1.2em', height: '1.2em', verticalAlign: '-0.2em' }}
                    />
                  </a>




                  <div
                    className='relative inline-flex'
                    onPointerEnter={(e) => {
                      if (e.pointerType === 'mouse') setShowXiaohongshuQR(true)
                    }}
                    onPointerLeave={(e) => {
                      if (e.pointerType === 'mouse') setShowXiaohongshuQR(false)
                    }}
                  >
                    <span
                      className='cursor-pointer transform transition-transform duration-150 hover:scale-125'
                      title='小红书'
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        setShowDouyinQR(false)
                        setShowXiaohongshuQR(v => !v)
                      }}
                    >
                      <img
                        src='/images/xiaohongshutubiao.svg'
                        alt='xiaohongshu'
                        className='inline-block hover:opacity-80 dark:invert'
                        style={{ width: '1.2em', height: '1.2em', verticalAlign: '-0.2em' }}
                      />
                    </span>
                    {showXiaohongshuQR && (
                      <div className='absolute bottom-12 left-1/2 -translate-x-1/2 z-40'>
                        <div className='w-60 rounded-xl bg-white dark:bg-neutral-800 shadow-2xl ring-1 ring-black/5 flex flex-col items-center px-3 py-2'>
                          <img
                            src='/images/xiaohongshu-qr.jpg'
                            alt='小红书二维码'
                            className='block w-full h-auto object-contain'
                            draggable={false}
                          />
                          <div className='mt-1 text-[11px] leading-none text-gray-600 dark:text-gray-300 whitespace-nowrap'>
                            扫码关注我的小红书
                          </div>
                        </div>
                      </div>
                    )}
                  </div>




                  <div
                    className='relative inline-flex'
                    onPointerEnter={(e) => {
                      if (e.pointerType === 'mouse') setShowDouyinQR(true)
                    }}
                    onPointerLeave={(e) => {
                      if (e.pointerType === 'mouse') setShowDouyinQR(false)
                    }}
                  >
                    <span
                      className='cursor-pointer transform transition-transform duration-150 hover:scale-125'
                      title='抖音'
                      onClick={(e) => {
                        e.preventDefault()
                        e.stopPropagation()
                        setShowXiaohongshuQR(false)
                        setShowDouyinQR(v => !v)
                      }}
                    >
                      <img
                        src='https://cdn.jsdmirror.com/npm/simple-icons@latest/icons/tiktok.svg'
                        alt='douyin'
                        className='inline-block hover:opacity-80 dark:invert'
                        style={{ width: '1em', height: '1em', verticalAlign: '-0.125em' }}
                      />
                    </span>
                    {showDouyinQR && (
                      <div className='absolute bottom-12 left-1/2 -translate-x-1/2 z-40'>
                        <div className='w-60 rounded-xl bg-white dark:bg-neutral-800 shadow-2xl ring-1 ring-black/5 flex flex-col items-center px-3 py-2'>
                          <img
                            src='/images/douyin-qr.jpg'
                            alt='抖音二维码'
                            className='block w-full h-auto object-contain'
                            draggable={false}
                          />
                          <div className='mt-1 text-[11px] leading-none text-gray-600 dark:text-gray-300 whitespace-nowrap'>
                            扫码关注我的抖音
                          </div>
                        </div>
                      </div>
                    )}
                  </div>

        {CONTACT_GITHUB && (
          <a
            target='_blank'
            rel='noreferrer'
            title={'github'}
            href={CONTACT_GITHUB}>
            <i className={`${iconClass} fab fa-github`} />
          </a>
        )}
        {CONTACT_ORCID && (
          <a
            target='_blank'
            rel='noreferrer'
            title={'ORCID'}
            href={CONTACT_ORCID}>
            <i className={`${iconClass} fab fa-orcid`} />
          </a>
        )}
        {CONTACT_CSDN && (
          <a
            target='_blank'
            rel='noreferrer'
            title={'CSDN'}
            href={CONTACT_CSDN}>
            <i className={`${iconClass} fab fa-csdn`} />
          </a>
        )}
        {CONTACT_JUEJIN && (
          <a
            target='_blank'
            rel='noreferrer'
            title={'稀土掘金'}
            href={CONTACT_JUEJIN}>
            <i className={`${iconClass} fab fa-juejin`} />
          </a>
        )}
        {CONTACT_TWITTER && (
          <a
            target='_blank'
            rel='noreferrer'
            title={'twitter'}
            href={CONTACT_TWITTER}>
            <i className={`${iconClass} fab fa-twitter`} />
          </a>
        )}
        {CONTACT_TELEGRAM && (
          <a
            target='_blank'
            rel='noreferrer'
            href={CONTACT_TELEGRAM}
            title={'telegram'}>
            <i className={`${iconClass} fab fa-telegram`} />
          </a>
        )}
        {CONTACT_LINKEDIN && (
          <a
            target='_blank'
            rel='noreferrer'
            href={CONTACT_LINKEDIN}
            title={'linkIn'}>
            <i className={`${iconClass} fab fa-linkedin`} />
          </a>
        )}
        {CONTACT_WEIBO && (
          <a
            target='_blank'
            rel='noreferrer'
            title={'weibo'}
            href={CONTACT_WEIBO}>
            <i className={`${iconClass} fab fa-weibo`} />
          </a>
        )}
        {CONTACT_INSTAGRAM && (
          <a
            target='_blank'
            rel='noreferrer'
            title={'instagram'}
            href={CONTACT_INSTAGRAM}>
            <i className={`${iconClass} fab fa-instagram`} />
          </a>
        )}
        {CONTACT_EMAIL && (
          <a
            onClick={e => handleEmailClick(e, emailIcon, CONTACT_EMAIL)}
            title='email'
            className='cursor-pointer'
            ref={emailIcon}>
            <i className={`${iconClass} fas fa-envelope`} />
          </a>
        )}
        {ENABLE_RSS && (
          <a
            target='_blank'
            rel='noreferrer'
            title={'RSS'}
            href={'/rss/feed.xml'}>
            <i className={`${iconClass} fas fa-rss`} />
          </a>
        )}
        {CONTACT_BILIBILI && (
          <a
            target='_blank'
            rel='noreferrer'
            title={'bilibili'}
            href={CONTACT_BILIBILI}>
            <i className={`${iconClass} fab fa-bilibili`} />
          </a>
        )}
        {CONTACT_YOUTUBE && (
          <a
            target='_blank'
            rel='noreferrer'
            title={'youtube'}
            href={CONTACT_YOUTUBE}>
            <i className={`${iconClass} fab fa-youtube`} />
          </a>
        )}
      </div>
    </div>
  )
}
export default SocialButton
