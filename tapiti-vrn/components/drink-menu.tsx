'use client'

import Image from 'next/image'
import { useState } from 'react'
import { Coffee, CupSoda, Leaf, Sparkles } from 'lucide-react'
import { asset } from '@/lib/assets'

const categories = [
  { name: 'Бабл-ти', icon: CupSoda }, { name: 'Фруктовые чаи', icon: Leaf },
  { name: 'Кофе', icon: Coffee }, { name: 'Сезонное', icon: Sparkles },
] as const

const drinks = [
  { category: 0, name: 'Классический милк-ти', taste: 'Чёрный чай, молоко и мягкая тапиока. Та самая классика.', size: 500, price: 340, image: 'classic', badge: 'Классика' },
  { category: 0, name: 'Клубничное облако', taste: 'Клубника, молоко и сливочный крем. С тапиокой или клубничными джус-боллами.', size: 500, price: 365, image: 'strawberry', badge: 'Ягодный' },
  { category: 0, name: 'Матча с тапиокой', taste: 'Зелёная матча, молоко и тапиока. Мягкий вкус с лёгкой горчинкой.', size: 500, price: 365, image: 'matcha', badge: 'На матче' },
  { category: 1, name: 'Манго и маракуйя', taste: 'Освежающий чай с тропическими фруктами и сочными джус-боллами.', size: 500, price: 340, image: 'fruit', badge: 'Фруктовый' },
  { category: 2, name: 'Айс-латте с карамелью', taste: 'Эспрессо, холодное молоко, лёд и капля карамели.', size: 400, price: 290, image: 'coffee', badge: 'Со льдом' },
  { category: 3, name: 'Тёмное желание', taste: 'Черничные джус-боллы или тапиока — выбирай, что хочется сегодня.', size: 500, price: 365, image: 'berry', badge: 'Ягодный' },
]

const rubles = new Intl.NumberFormat('ru-RU', { style: 'currency', currency: 'RUB', maximumFractionDigits: 0 })

export function DrinkMenu() {
  const [category, setCategory] = useState(0)
  return (
    <section id="menu" className="site-wrap section menu-section" aria-labelledby="menu-title">
      <p className="kicker"><span /> Меню TapiTi</p>
      <h2 id="menu-title">Найди свой <em>вкус</em></h2>
      <p className="section-intro">От молочной классики с тапиокой до фруктовых чаёв со льдом.</p>
      <div className="filter-list" role="group" aria-label="Категории напитков">
        {categories.map(({ name, icon: Icon }, index) => (
          <button key={name} type="button" className="pill" aria-controls="drink-list" aria-pressed={category === index} onClick={() => setCategory(index)}>
            <Icon size={18} aria-hidden="true" /> {name}
          </button>
        ))}
      </div>
      <div id="drink-list" className="drink-grid" aria-live="polite">
        {drinks.filter((drink) => drink.category === category).map((drink) => (
          <a className="drink-card" key={drink.name} href="#locations" aria-label={`${drink.name} — где попробовать`}>
            <div className="drink-art">
              <Image src={asset(`/${drink.image}.webp`)} alt="" width={480} height={480} />
              <span className="drink-badge">{drink.badge}</span>
            </div>
            <div className="drink-body">
              <h3>{drink.name}</h3>
              <p>{drink.taste}</p>
              <div className="drink-price"><span>{drink.size} мл</span><strong>{rubles.format(drink.price)}</strong></div>
            </div>
            <span className="drink-location">Где попробовать <span aria-hidden="true">↗</span></span>
          </a>
        ))}
      </div>
      <p className="menu-note">Фото передают настроение вкусов. Цены и объёмы ориентировочные — актуальное меню подскажут в кофейне.</p>
    </section>
  )
}
