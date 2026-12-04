import { useRef, useState, type KeyboardEvent } from 'react'
import { FiArrowRight, FiArrowUpRight, FiMail } from 'react-icons/fi'
import { SiteLayout } from '../components/SiteChrome'
import { CONTACT_EMAIL, chromeCopy } from '../content/chromeCopy'
import { useLanguage } from '../i18n/LanguageContext'
import { fillTemplate, replaceName, siteContent } from '../content/siteContent'
import { products, type ProductSlug } from '../content/productCatalog'

type ProductFilter = 'all' | 'live' | 'development'
type StoryTab = 'why' | 'how' | 'about'

const storyTabs: StoryTab[] = ['why', 'how', 'about']
const isLive = (product: (typeof products)[number]) => Boolean(product.publicUrl)

/** Arrow-key, Home and End support for a row of tabs (WAI-ARIA tabs pattern). */
function useTabKeys<T extends string>(keys: T[], onSelect: (key: T) => void) {
  const refs = useRef<Record<string, HTMLButtonElement | null>>({})
  const onKeyDown = (event: KeyboardEvent<HTMLButtonElement>, current: T) => {
    const index = keys.indexOf(current)
    let next: number | null = null
    if (event.key === 'ArrowRight') next = (index + 1) % keys.length
    else if (event.key === 'ArrowLeft') next = (index - 1 + keys.length) % keys.length
    else if (event.key === 'Home') next = 0
    else if (event.key === 'End') next = keys.length - 1
    if (next === null) return
    event.preventDefault()
    onSelect(keys[next])
    refs.current[keys[next]]?.focus()
  }
  return { refs, onKeyDown }
}

export function HomePage() {
  const { language } = useLanguage()
  const copy = siteContent[language]
  const chrome = chromeCopy[language]

  const [filter, setFilter] = useState<ProductFilter>('all')
  const [selectedSlug, setSelectedSlug] = useState<ProductSlug>(products.find(isLive)?.slug ?? products[0].slug)
  const [storyTab, setStoryTab] = useState<StoryTab>('why')
  const [principleIndex, setPrincipleIndex] = useState(0)
  const storyKeys = useTabKeys(storyTabs, setStoryTab)

  const liveProducts = products.filter(isLive)
  const developmentProducts = products.filter((product) => !isLive(product))
  const matchesFilter = (product: (typeof products)[number]) =>
    filter === 'all' || (filter === 'live' ? isLive(product) : !isLive(product))
  const visibleProducts = products.filter(matchesFilter)
  const selected = products.find((product) => product.slug === selectedSlug) ?? products[0]
  const selectedCopy = copy.productCopy[selected.name]
  const openLabel = replaceName(chrome.openProduct, '').trim()

  const chooseFilter = (next: ProductFilter) => {
    setFilter(next)
    const fits = (product: (typeof products)[number]) =>
      next === 'all' || (next === 'live' ? isLive(product) : !isLive(product))
    if (!fits(selected)) setSelectedSlug((products.find(fits) ?? products[0]).slug)
  }

  const filters: { key: ProductFilter; label: string }[] = [
    { key: 'all', label: copy.home.filterAll },
    { key: 'live', label: chrome.statusLive },
    { key: 'development', label: chrome.statusDevelopment },
  ]

  const storyLabels: Record<StoryTab, string> = {
    why: copy.purpose.eyebrow,
    how: copy.principles.eyebrow,
    about: copy.hero.meet,
  }

  const principle = copy.principles.items[principleIndex]

  return (
    <SiteLayout current="home" className="home-shell">
      {(theme) => (
        <main id="main">
          <section className="hero" id="top">
            <div className="hero__copy">
              <p className="eyebrow">{copy.hero.eyebrow}</p>
              <h1>{copy.hero.title}</h1>
              <p className="hero__lead">{copy.hero.lead}</p>
              <div className="actions">
                <a className="button button--primary" href="#products">{copy.hero.discover} <FiArrowRight aria-hidden="true" /></a>
                <a className="button button--ghost" href="./about.html">{copy.hero.meet} <FiArrowRight aria-hidden="true" /></a>
              </div>
            </div>

            <aside className="hero-panel" aria-labelledby="live-title">
              <div className="hero-panel__head">
                <h2 id="live-title">{chrome.statusLive}</h2>
                <span>{fillTemplate(copy.home.liveCount, { live: liveProducts.length, total: products.length })}</span>
              </div>
              <ul className="hero-panel__list">
                {liveProducts.map((product) => (
                  <li className="hero-panel__item" key={product.slug}>
                    <span className="logo-tile">
                      <img src={theme === 'dark' ? product.logoDark : product.logoLight} alt="" width="64" height="64" decoding="async" fetchPriority="high" />
                    </span>
                    <span className="hero-panel__text">
                      <strong>{product.name}</strong>
                      <span>{copy.productCopy[product.name].category}</span>
                    </span>
                    <a className="text-link" href={product.publicUrl} target="_blank" rel="noopener noreferrer" aria-label={replaceName(chrome.openProduct, product.name)}>
                      {openLabel} <FiArrowUpRight aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
              {developmentProducts.length > 0 ? (
                <p className="hero-panel__note">
                  {fillTemplate(copy.home.moreInDevelopment, {
                    count: developmentProducts.length,
                    names: developmentProducts.map((product) => product.name).join(', '),
                  })}
                </p>
              ) : null}
            </aside>
          </section>

          <section className="section" id="products" aria-labelledby="products-title">
            <div className="section-row">
              <div className="section-heading">
                <p className="eyebrow">{copy.products.eyebrow}</p>
                <h2 id="products-title">{copy.products.title}</h2>
              </div>
              <div className="pill-group" role="group" aria-label={copy.home.filterLabel}>
                {filters.map((option) => (
                  <button key={option.key} type="button" aria-pressed={filter === option.key} onClick={() => chooseFilter(option.key)}>
                    {option.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="explorer">
              <ul className="product-grid">
                {visibleProducts.map((product) => {
                  const productCopy = copy.productCopy[product.name]
                  const live = isLive(product)
                  const isSelected = product.slug === selected.slug
                  return (
                    <li className={isSelected ? 'product-card is-selected fade-in' : 'product-card fade-in'} key={product.slug}>
                      <button
                        className="product-card__select"
                        type="button"
                        aria-pressed={isSelected}
                        aria-controls="product-detail"
                        aria-label={replaceName(copy.home.selectProduct, product.name)}
                        onClick={() => setSelectedSlug(product.slug)}
                      />
                      <span className="logo-tile">
                        <img src={theme === 'dark' ? product.logoDark : product.logoLight} alt="" width="64" height="64" loading="lazy" decoding="async" />
                      </span>
                      <h3><a className="card-link" href={product.href}>{product.name}</a></h3>
                      <p className="product-card__category">{productCopy.category}</p>
                      {isSelected ? (
                        <p className="product-card__description fade-in">
                          {productCopy.description}{' '}
                          <a className="text-link" href={product.href}>{chrome.learnMore} <FiArrowRight aria-hidden="true" /></a>
                        </p>
                      ) : null}
                      <div className="product-card__footer">
                        <span className={live ? 'status status--live' : 'status'}>{live ? chrome.statusLive : chrome.statusDevelopment}</span>
                        {product.publicUrl ? (
                          <a className="text-link text-link--external" href={product.publicUrl} target="_blank" rel="noopener noreferrer" aria-label={replaceName(chrome.openProduct, product.name)}>
                            {openLabel} <FiArrowUpRight aria-hidden="true" />
                          </a>
                        ) : null}
                      </div>
                    </li>
                  )
                })}
              </ul>

              <div className="product-detail" id="product-detail" aria-live="polite">
                <div className="fade-in" key={selected.slug}>
                  <span className="logo-tile logo-tile--large">
                    <img src={theme === 'dark' ? selected.logoDark : selected.logoLight} alt="" width="96" height="96" decoding="async" />
                  </span>
                  <p className="product-card__category">{selectedCopy.category}</p>
                  <h3>{selected.name}</h3>
                  <p className="product-detail__text">{selectedCopy.description}</p>
                  <div className="actions">
                    {selected.publicUrl ? (
                      <a className="button button--blue" href={selected.publicUrl} target="_blank" rel="noopener noreferrer">
                        {replaceName(chrome.openProduct, selected.name)} <FiArrowUpRight aria-hidden="true" />
                      </a>
                    ) : null}
                    <a className="text-link" href={selected.href}>{chrome.learnMore} <FiArrowRight aria-hidden="true" /></a>
                  </div>
                </div>
              </div>
            </div>
          </section>

          <section className="section" id="about" aria-labelledby="story-title">
            <h2 id="story-title" className="visually-hidden">{copy.home.storyLabel}</h2>
            <div className="story-card">
              <div className="pill-group" role="tablist" aria-label={copy.home.storyLabel}>
                {storyTabs.map((tab) => (
                  <button
                    key={tab}
                    ref={(element) => { storyKeys.refs.current[tab] = element }}
                    id={`story-tab-${tab}`}
                    type="button"
                    role="tab"
                    aria-selected={storyTab === tab}
                    aria-controls={`story-panel-${tab}`}
                    tabIndex={storyTab === tab ? 0 : -1}
                    onClick={() => setStoryTab(tab)}
                    onKeyDown={(event) => storyKeys.onKeyDown(event, tab)}
                  >
                    {storyLabels[tab]}
                  </button>
                ))}
              </div>

              <div className="story-panel fade-in" key={storyTab} id={`story-panel-${storyTab}`} role="tabpanel" aria-labelledby={`story-tab-${storyTab}`} tabIndex={0}>
                {storyTab === 'why' ? (
                  <div className="split">
                    <h3 className="story-title">{copy.purpose.title}</h3>
                    <p className="story-text">{copy.purpose.text}</p>
                  </div>
                ) : null}

                {storyTab === 'how' ? (
                  <div className="split">
                    <div>
                      <h3 className="story-title">{copy.principles.title}</h3>
                      <ol className="stepper">
                        {copy.principles.items.map((item, index) => (
                          <li key={item.title}>
                            <button type="button" aria-pressed={principleIndex === index} aria-controls="principle-detail" onClick={() => setPrincipleIndex(index)}>
                              <span className="stepper__number" aria-hidden="true">{index + 1}</span>
                              {item.title}
                            </button>
                          </li>
                        ))}
                      </ol>
                    </div>
                    <div className="principle-detail" id="principle-detail" aria-live="polite">
                      <div className="fade-in" key={principle.title}>
                        <p className="eyebrow">{fillTemplate(copy.home.principleLabel, { n: principleIndex + 1 })}</p>
                        <h4>{principle.title}</h4>
                        <p>{principle.text}</p>
                        <a className="text-link" href="./how-we-build.html">{chrome.nav.how} <FiArrowRight aria-hidden="true" /></a>
                      </div>
                    </div>
                  </div>
                ) : null}

                {storyTab === 'about' ? (
                  <div className="split">
                    <h3 className="story-title">{copy.about.title}</h3>
                    <div className="prose">
                      {copy.about.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
                      <p className="muted">{copy.future.text}</p>
                      <a className="text-link" href="./about.html">{copy.hero.meet} <FiArrowRight aria-hidden="true" /></a>
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </section>

          <section className="cta-band" id="contact" aria-labelledby="contact-title">
            <div>
              <h2 id="contact-title">{copy.contact.title}</h2>
              <p>{copy.contact.text}</p>
            </div>
            <a className="button button--primary" href={`mailto:${CONTACT_EMAIL}`}><FiMail aria-hidden="true" /> {copy.contact.email}</a>
          </section>
        </main>
      )}
    </SiteLayout>
  )
}
