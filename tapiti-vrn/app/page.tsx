import Image from 'next/image'
import { ArrowDown, ArrowUpRight, Clock3, Heart, MapPin, Pause, Play, Sparkles, Star } from 'lucide-react'
import { DrinkMenu } from '@/components/drink-menu'
import { DrinkBuilder } from '@/components/drink-builder'
import { CareersContact } from '@/components/careers-contact'
import { asset } from '@/lib/assets'

const navigation = [['Меню', '#menu'], ['Конструктор', '#builder'], ['О нас', '#about'], ['Адреса', '#locations']]
const mapUrl = 'https://2gis.ru/voronezh/firm/70000001089279046'
const branches = [
  { name: 'ЖК «Озерки»', address: 'ул. Адмирала Чурсина, 2/1', detail: '1 этаж, супермаркет «Пятёрочка»', hours: 'Ежедневно, 10:00–22:00', url: mapUrl },
  { name: 'ТРЦ «Галерея Чижова»', address: 'ул. Кольцовская, 35', detail: '4 этаж', hours: 'Ежедневно, 10:00–22:00', url: mapSearch('Кольцовская 35') },
  { name: 'ТРК «Арена»', address: 'бульвар Победы, 23Б', detail: '3 этаж', url: mapSearch('бульвар Победы 23Б') },
  { name: 'Парк «Дельфин»', address: 'парк «Дельфин», Железнодорожный район', detail: 'Павильон на территории парка', url: mapSearch('парк Дельфин') },
  { name: 'ТРЦ «Максимир»', address: 'Ленинский проспект, 174п', detail: '3 этаж, фуд-корт', url: mapSearch('Ленинский проспект 174п') },
]
const reasons = [
  { icon: Clock3, heading: 'Всегда свежая тапиока', text: 'Варим новую порцию каждые 4 часа, чтобы шарики оставались мягкими и упругими.' },
  { icon: Sparkles, heading: 'Авторские миксы', text: 'Смешиваем чай, фрукты и молоко так, чтобы хотелось попробовать ещё один вкус.' },
  { icon: Heart, heading: 'Уютная пауза', text: 'Заглядывай после учёбы, на прогулке или просто по дороге домой.' },
]
const socials = [['ВКонтакте', 'https://vk.com/tapiti_vrn'], ['Telegram', 'https://t.me/tapiti_vrn'], ['TikTok', 'https://www.tiktok.com/@tapiti.bubble.tea'], ['Instagram*', 'https://www.instagram.com/tapiti_vrn']]

function mapSearch(address: string) {
  return `https://2gis.ru/voronezh/search/${encodeURIComponent(`TapiTi ${address}`)}`
}

function Brand() {
  return <a className="brand" href="#top" aria-label="TapiTi — наверх" translate="no"><Image src={asset('/tapiti-logo.png')} alt="" width={44} height={44} /><span>Tapi<b>Ti</b><i>.</i></span></a>
}

function Header() {
  return <header className="site-header" id="top"><div className="site-wrap header-inner">
    <Brand />
    <nav className="desktop-nav" aria-label="По сайту">{navigation.map(([label, url]) => <a key={url} href={url}>{label}</a>)}</nav>
    <a className="action header-cta" href="#locations"><MapPin size={17} aria-hidden="true" /> Мы в Воронеже</a>
    <nav className="mobile-nav" aria-label="По сайту">{navigation.map(([label, url]) => <a key={url} href={url}>{label}</a>)}</nav>
  </div></header>
}

const flavorHighlights = ['Свежая тапиока', 'Авторские вкусы', 'Чай, кофе и джус-боллы', 'Сделано в Воронеже']

function FlavorStrip() {
  return <div className="flavor-strip">
    <div className="strip-window"><div className="strip-track" id="flavor-track">
      {[false, true].map((duplicate) => <ul key={String(duplicate)} className="strip-group" role="list" aria-hidden={duplicate || undefined}>
        {flavorHighlights.map((highlight) => <li key={highlight}>{highlight}<Star className="strip-spark" size={13} fill="currentColor" aria-hidden="true" /></li>)}
      </ul>)}
    </div></div>
    <label className="strip-control">
      <input className="sr-only" type="checkbox" aria-label="Пауза бегущей строки" aria-controls="flavor-track" />
      <Pause className="strip-pause" size={16} aria-hidden="true" />
      <Play className="strip-play" size={16} aria-hidden="true" />
    </label>
  </div>
}

function Hero() {
  return <>
    <section className="hero" aria-labelledby="hero-title">
      <div className="site-wrap hero-inner">
        <div className="hero-content">
          <p className="hero-label"><span /> Бабл-ти и кофе в Воронеже</p>
          <h1 id="hero-title">Бабл-ти, в который <em>влюбляешься</em></h1>
          <p className="hero-description">Мягкая тапиока, сочные джус-боллы и вкусы, за которыми хочется возвращаться. Найди свой любимый микс в TapiTi!</p>
          <div className="hero-actions">
            <a className="action action-primary" href="#menu">Выбрать напиток <ArrowDown size={19} aria-hidden="true" /></a>
            <a className="action action-light" href="#locations"><MapPin size={19} aria-hidden="true" /> Наши кофейни</a>
          </div>
        </div>
        <div className="hero-art">
          <Image className="hero-photo" src={asset('/hero.webp')} alt="Клубничный бабл-ти и матча со льдом и тапиокой" fill preload sizes="(max-width: 760px) 92vw, 52vw" />
          <span className="art-tag"><Sparkles size={15} aria-hidden="true" /> С тапиокой вкуснее!</span>
          <div className="fox-sticker"><Image src={asset('/tapiti-logo.png')} width={112} height={112} alt="Лисичка TapiTi" /></div>
        </div>
      </div>
    </section>
    <FlavorStrip />
  </>
}

function About() {
  return <section id="about" className="site-wrap section" aria-labelledby="about-title">
    <div className="about-grid">
      <div><p className="kicker"><span /> О нас</p><h2 id="about-title">Почему <em>TapiTi?</em></h2>
      <div className="reason-list">{reasons.map(({ icon: Icon, heading, text }) => <article key={heading} className="reason"><div className="icon-chip"><Icon size={24} aria-hidden="true" /></div><div><h3>{heading}</h3><p>{text}</p></div></article>)}</div></div>
      <div className="about-art"><Image src={asset('/banner.webp')} alt="Фирменный рисунок TapiTi: два стаканчика бабл-ти среди улыбающихся пузырьков" fill sizes="(max-width: 760px) 92vw, 48vw" /></div>
    </div>
  </section>
}

function Locations() {
  return <section id="locations" className="location-section" aria-labelledby="locations-title"><div className="site-wrap section">
    <p className="kicker"><span /> Кофейни TapiTi</p><h2 id="locations-title">Где выпить <em>бабл-ти?</em></h2>
    <p className="section-intro">Пять точек в Воронеже. Загляни в ту, что ближе.</p>
    <div className="location-grid">{branches.map((branch) => <article className="location-card" key={branch.name}>
      <div className="icon-chip"><MapPin size={23} aria-hidden="true" /></div><h3>{branch.name}</h3>
      <p>{branch.address}</p><p className="location-detail">{branch.detail}</p>
      <p className="location-hours"><Clock3 size={16} aria-hidden="true" /> {branch.hours ?? 'Ежедневно, 10:00–22:00'}</p>
      <a className="action action-light" target="_blank" rel="noopener noreferrer" href={branch.url} aria-label={`${branch.name} — открыть в 2ГИС (в новой вкладке)`}>Открыть в 2ГИС <ArrowUpRight size={17} aria-hidden="true" /></a>
    </article>)}</div>
  </div></section>
}

function Footer() {
  return <footer className="site-footer"><div className="site-wrap">
    <div className="footer-top"><div><Brand /><p>Бабл-ти и кофе в Воронеже</p></div>
    <div><h2>Мы в соцсетях</h2><ul className="social-list">{socials.map(([label, url]) => <li key={url}><a href={url} target="_blank" rel="noopener noreferrer" aria-label={`${label} (в новой вкладке)`}>{label} <ArrowUpRight size={15} aria-hidden="true" /></a></li>)}</ul></div>
    <div><h2>Связаться с нами</h2><a href="mailto:tapiti24@mail.com">tapiti24@mail.com</a><br /><CareersContact /></div></div>
    <section className="footer-disclaimer" aria-labelledby="disclaimer-title">
      <h2 id="disclaimer-title">О демоверсии</h2>
      <p>Сайт является демо-версией и создан исключительно в ознакомительных целях (не для коммерческого использования). Все права на материалы и товарные знаки принадлежат их правообладателям. По первому требованию контент будет удалён.</p>
      <p>Почта разработчика: <a href="mailto:pekin.gleb2010@mail.ru">pekin.gleb2010@mail.ru</a></p>
    </section>
    <div className="footer-bottom"><p>© {new Date().getFullYear()} TapiTi</p><p>*Деятельность компании Meta Platforms Inc. по реализации социальных сетей Facebook и Instagram признана экстремистской и запрещена на территории Российской Федерации.</p></div>
  </div></footer>
}

export default function Page() {
  return <><a className="skip-link" href="#main">Перейти к содержимому</a><Header /><main id="main"><Hero /><DrinkMenu /><DrinkBuilder /><About /><Locations /></main><Footer /></>
}
