'use client'

import { useState } from 'react'
import { ArrowUpRight, Sparkles } from 'lucide-react'

const noTopping = 'Без топпинга'

const groups = [
  { key: 'base', label: 'Основа', choices: ['Чай', 'Молоко', 'Кофе'] },
  { key: 'flavor', label: 'Вкус', choices: ['Клубника', 'Манго', 'Ваниль', 'Черника'] },
  { key: 'topping', label: 'Топпинг', choices: [noTopping, 'Тапиока', 'Джус-боллы', 'Желе'] },
] as const
const startingMix = { base: 'Чай', flavor: 'Клубника', topping: noTopping }

export function DrinkBuilder() {
  const [mix, setMix] = useState(startingMix)
  const currentFlavor = groups[1].choices.findIndex((choice) => choice === mix.flavor)

  return (
    <section id="builder" className="site-wrap section" aria-labelledby="builder-title">
      <div className="builder-panel">
        <div>
          <p className="kicker"><span /> Конструктор напитка</p>
          <h2 id="builder-title">Собери свой <em>бабл-ти</em></h2>
          <p className="section-intro">Выбери основу, добавь любимый вкус и реши, что окажется на дне стакана.</p>
          <div className="options">
            {groups.map(({ key, label, choices }, index) => (
              <fieldset key={key}>
                <legend><span>{index + 1}</span> {label}</legend>
                <div className="option-list">
                  {choices.map((choice) => (
                    <label className="radio-pill" key={choice}>
                      <input type="radio" name={key} value={choice} checked={mix[key] === choice} onChange={() => setMix((previous) => ({ ...previous, [key]: choice }))} />
                      <span>{choice}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
            ))}
          </div>
        </div>
        <div className="mix-result" data-flavor={currentFlavor}>
          <div className="mix-visual" aria-hidden="true">
            <Sparkles className="mix-spark" size={40} strokeWidth={1.4} />
            <div className="mix-straw" /><div className="mix-lid" />
            <div className="mix-cup" data-topping={mix.topping}>
              {mix.topping !== noTopping && Array.from({ length: 8 }, (_, index) => <span key={index} />)}
            </div>
          </div>
          <div className="mix-copy" aria-live="polite" aria-atomic="true">
            <h3>Твой микс</h3>
            <p>{mix.base} + {mix.flavor.toLowerCase()}{mix.topping === noTopping ? ' · без топпинга' : ` + ${mix.topping.toLowerCase()}`}</p>
          </div>
          <a className="action action-primary" href="#locations">Попробовать в TapiTi <ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </div>
    </section>
  )
}
