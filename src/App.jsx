import { useState } from 'react'

export default function App() {
  const [activePage, setActivePage] = useState('Ana səhifə')

  const menu = [
    'Ana səhifə',
    'Siniflər',
    'Şagirdlər',
    'Müəllimlər',
    'Fənlər',
    'Qiymətləndirmələr',
    'Nəticələrin təhlili',
    'Arxiv',
    'İdarəetmə'
  ]

  return (
    <div className="app">
      <aside className="sidebar">
        <h2>KÖBƏR ZƏYZİD</h2>
        <p className="subtitle">ASSESSMENT SYSTEM</p>

        <nav>
          {menu.map(item => (
            <button
              key={item}
              className={activePage === item ? 'active' : ''}
              onClick={() => setActivePage(item)}
            >
              {item}
            </button>
          ))}
        </nav>
      </aside>

      <main className="main">
        <header>
          <div>
            <h1>{activePage}</h1>
            <p>Köbər Zəyzid kənd tam orta ümumtəhsil məktəbi</p>
          </div>
          <span className="admin">Administrator</span>
        </header>

        <section className="welcome">
          <h2>Qiymətləndirmə sisteminə xoş gəlmisiniz!</h2>
          <p>Elektron məktəb idarəetmə və qiymətləndirmə platforması</p>
        </section>

        <section className="cards">
          {[
            'Siniflər',
            'Şagirdlər',
            'Müəllimlər',
            'Qiymətləndirmələr'
          ].map(item => (
            <div className="card" key={item}>
              <h3>{item}</h3>
              <p>İdarəetmə bölməsi</p>
            </div>
          ))}
        </section>
      </main>
    </div>
  )
}
