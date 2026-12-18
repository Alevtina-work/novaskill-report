import { useMemo, useState, type ReactNode, type CSSProperties } from 'react'
import {
  Area, AreaChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis,
  BarChart, Bar, Cell,
} from 'recharts'
import {
  ArrowDownRight, ArrowUpRight, BadgeCheck, BarChart3, CalendarDays,
  Check, ChevronDown, Clock3, Headphones, Layers3, Menu, MessageCircle,
  Moon, Phone, ShieldCheck, Sparkles, Users, X, Zap,
} from 'lucide-react'
import { funnelData, monthlyData, operating, type Period } from './data'
import { formatDuration, shiftStatus, staffingModel } from './calculations'

const money = (n: number) => new Intl.NumberFormat('ru-RU').format(n)

function SectionHeading({ eyebrow, title, description }: { eyebrow: string; title: string; description?: string }) {
  return <div className="section-heading">
    <div className="eyebrow">{eyebrow}</div>
    <h2>{title}</h2>
    {description && <p>{description}</p>}
  </div>
}

function Metric({ label, value, note, tone = 'default', icon }: {
  label: string; value: string; note: string; tone?: 'default' | 'purple' | 'teal' | 'orange'; icon: ReactNode
}) {
  return <div className="metric-card">
    <div className={`metric-icon ${tone}`}>{icon}</div>
    <div className="metric-label">{label}</div>
    <div className="metric-value">{value}</div>
    <div className="metric-note">{note}</div>
  </div>
}

function App() {
  const [period, setPeriod] = useState<Period>('Август')
  const [funnel, setFunnel] = useState<'warm' | 'hot'>('warm')
  const [managers, setManagers] = useState(7)
  const [recommendationOpen, setRecommendationOpen] = useState(false)
  const [staffingMode, setStaffingMode] = useState<5 | 6>(5)
  const [reserve, setReserve] = useState(20)
  const [mobileMenu, setMobileMenu] = useState(false)

  const current = monthlyData.find(d => d.month === period)!
  const previous = monthlyData[monthlyData.findIndex(d => d.month === period) - 1]
  const warmGrowth = previous ? Math.round((current.warm / previous.warm - 1) * 100) : null
  const hotGrowth = previous ? Math.round((current.hot / previous.hot - 1) * 100) : null
  const status = shiftStatus(managers)
  const staff = staffingModel(staffingMode, reserve / 100)
  const stages = funnelData[funnel]
  const warmToHot = (current.warm / current.hot).toFixed(1)

  const trafficChart = useMemo(() => monthlyData.map(d => ({
    ...d, month: d.month.slice(0, 3),
  })), [])

  const jumpTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
    setMobileMenu(false)
  }

  return <div className="app-shell">
    <header className="topbar">
      <a className="brand" href="#top" onClick={e => { e.preventDefault(); jumpTo('top') }}>
        <span className="brand-mark"><span /></span>
        <span>NOVA<span className="brand-light">SKILL</span></span>
      </a>
      <nav className={mobileMenu ? 'nav-links open' : 'nav-links'}>
        <button onClick={() => jumpTo('overview')}>Обзор</button>
        <button onClick={() => jumpTo('traffic')}>Поток</button>
        <button onClick={() => jumpTo('funnel')}>Воронка</button>
        <button onClick={() => jumpTo('capacity')}>Мощность</button>
        <button onClick={() => jumpTo('decision')}>Решение</button>
      </nav>
      <div className="topbar-right">
        <span className="report-period"><span className="live-dot" /> ИЮНЬ — АВГУСТ 2026</span>
        <button className="mobile-menu" aria-label="Открыть меню" onClick={() => setMobileMenu(!mobileMenu)}>
          {mobileMenu ? <X size={19}/> : <Menu size={19}/>}
        </button>
      </div>
    </header>

    <main id="top">
      <section className="hero" id="overview">
        <div className="hero-grid">
          <div className="hero-copy">
            <div className="eyebrow"><span className="eyebrow-line" /> SALES OPERATIONS / ANALYTICS</div>
            <h1>Пора выстроить<br/>работу <span>по-новому</span></h1>
            <p className="hero-lead">Анализ входящих обращений NovaSkill и модель перехода к собственной команде продаж.</p>
            <div className="hero-callout">
              <div className="callout-icon"><Zap size={18}/></div>
              <div><strong>Главный инсайт</strong><p>64% обращений приходят вечером, а медианное первое касание занимает 8 ч 40 мин.</p></div>
            </div>
            <button className="primary-button" onClick={() => jumpTo('decision')}>Перейти к решению <ArrowDownRight size={17}/></button>
          </div>
          <div className="hero-visual">
            <div className="visual-glow" />
            <div className="orbit orbit-one" /><div className="orbit orbit-two" />
            <div className="hero-stat-card">
              <div className="mini-label">ТЁПЛЫЕ КОНТАКТЫ / ДЕНЬ</div>
              <div className="hero-number">176</div>
              <div className="hero-stat-bottom"><span className="positive"><ArrowUpRight size={14}/> +91,3%</span><span>за 3 месяца</span></div>
              <div className="spark-bars">{[22,29,25,38,34,48,44,59,53,70,64,88].map((h,i)=><i key={i} style={{height:`${h}%`}}/>)}</div>
            </div>
            <div className="floating-chip chip-top"><span className="chip-dot purple-dot"/> 18:30–22:30 <small>пиковое окно</small></div>
            
            <div className="floating-chip chip-bottom">
              <span className="chip-dot teal-dot"/>
              <strong className="chip-value">12</strong>
              <span className="chip-description">человек в модели 5/2*</span>
            </div>

            <div className="visual-caption">* 10 базовых + 20% резерв</div>
          </div>
        </div>
        <div className="hero-foot"><span>01 / EXECUTIVE SUMMARY</span><span>ВНУТРЕННИЙ АНАЛИТИЧЕСКИЙ ОТЧЁТ <span className="foot-sep">•</span> 2026</span></div>
      </section>

      <section className="section" id="traffic">
        <SectionHeading eyebrow="02 / INBOUND FLOW" title="Поток за день" description="Среднее количество новых обращений в день по месяцам наблюдения."/>
        <div className="period-toolbar">
          <div className="period-tabs" role="group" aria-label="Выбрать период">
            {(['Июнь','Июль','Август'] as Period[]).map(p=><button key={p} className={period===p?'active':''} onClick={()=>setPeriod(p)}>{p}</button>)}
          </div>
          <span className="toolbar-note"><CalendarDays size={14}/> Период наблюдения: 3 месяца</span>
        </div>
        <div className="traffic-layout">
          <div className="chart-card">
            <div className="card-topline"><div><div className="card-kicker">ДИНАМИКА ОБРАЩЕНИЙ</div><h3>Входящий поток / день</h3></div><div className="chart-legend"><span><i className="legend-dot purple-dot"/> Тёплые</span><span><i className="legend-dot teal-dot"/> Горячие</span></div></div>
            <div className="traffic-chart">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={trafficChart} margin={{top:12,right:8,left:-20,bottom:0}}>
                  <defs>
                    <linearGradient id="warmGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#8b7cff" stopOpacity={0.28}/><stop offset="100%" stopColor="#8b7cff" stopOpacity={0}/></linearGradient>
                    <linearGradient id="hotGradient" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stopColor="#46d6c1" stopOpacity={0.2}/><stop offset="100%" stopColor="#46d6c1" stopOpacity={0}/></linearGradient>
                  </defs>
                  <CartesianGrid stroke="#242938" strokeDasharray="3 5" vertical={false}/>
                  <XAxis dataKey="month" tick={{fill:'#8991a5',fontSize:12}} axisLine={false} tickLine={false}/>
                  <YAxis tick={{fill:'#8991a5',fontSize:11}} axisLine={false} tickLine={false}/>
                  <Tooltip contentStyle={{background:'#171c2a',border:'1px solid #30374a',borderRadius:12,color:'#fff'}}/>
                  <Area type="monotone" dataKey="warm" name="Тёплые контакты" stroke="#9587ff" strokeWidth={3} fill="url(#warmGradient)"/>
                  <Area type="monotone" dataKey="hot" name="Горячие заявки" stroke="#46d6c1" strokeWidth={2.5} fill="url(#hotGradient)"/>
                </AreaChart>
              </ResponsiveContainer>
            </div>
            <div className="selected-period"><span className="selected-dot"/> Выбран период: <strong>{period}</strong><span className="selected-values">{current.warm} тёплых / {current.hot} горячих в день</span></div>
          </div>
          <div className="traffic-side">
            <div className="stat-panel">
              <div className="stat-panel-label">ТЁПЛЫЕ КОНТАКТЫ / ДЕНЬ</div><div className="stat-panel-value">{current.warm}</div>
              <div className="stat-panel-foot">{warmGrowth !== null ? <span className="positive"><ArrowUpRight size={14}/> +{warmGrowth}%</span> : <span className="muted">Базовый период</span>}<span>к предыдущему месяцу</span></div>
            </div>
            <div className="stat-panel">
              <div className="stat-panel-label">ГОРЯЧИЕ ЗАЯВКИ / ДЕНЬ</div><div className="stat-panel-value teal-text">{current.hot}</div>
              <div className="stat-panel-foot">{hotGrowth !== null ? <span className="positive"><ArrowUpRight size={14}/> +{hotGrowth}%</span> : <span className="muted">Базовый период</span>}<span>к предыдущему месяцу</span></div>
            </div>
            <div className="ratio-card"><div className="ratio-icon"><Layers3 size={17}/></div><div><strong>1 к {warmToHot}</strong><span>горячая заявка на тёплый контакт · {period.toLowerCase()}</span></div></div>
          </div>
        </div>
        <div className="insight-strip">
          <div className="insight-symbol"><Moon size={18}/></div><div><strong>Вечер — ключевое окно спроса</strong><p>{operating.eveningShare}% контактов поступают с {operating.eveningStart} до {operating.eveningEnd}. Команда должна быть усилена именно в этот интервал.</p></div>
          <div className="insight-number">{operating.eveningShare}<small>%</small></div>
        </div>
        <div className="launch-grid">
          <div className="launch-card"><span className="launch-label">ЖИВОЙ ЗАПУСК · СРЕДНЕЕ</span><strong>420</strong><span>новых контактов в день</span></div>
          <div className="launch-card"><span className="launch-label">ЖИВОЙ ЗАПУСК · ПИК</span><strong>690</strong><span>новых контактов в день</span></div>
          <div className="launch-card"><span className="launch-label">ГОРЯЧИЕ ЗАЯВКИ · ПИК</span><strong>86</strong><span>заявок за день</span></div>
          <div className="launch-card"><span className="launch-label">ДЛИТЕЛЬНОСТЬ ПИКА</span><strong>2 дня</strong><span>обычная нагрузка запуска</span></div>
        </div>
      </section>

      <section className="section section-alt" id="funnel">
        <SectionHeading eyebrow="03 / CONVERSION" title="Тёплые контакты vs Горячие заявки" description="Сравните, как проходят воронку два типа входящего потока. Все проценты рассчитаны от 100 контактов на входе."/>
        <div className="funnel-switch-row">
          <div className="segmented">
            <button className={funnel==='warm'?'active':''} onClick={()=>setFunnel('warm')}>Тёплые контакты</button>
            <button className={funnel==='hot'?'active':''} onClick={()=>setFunnel('hot')}>Горячие заявки</button>
          </div>
          <span className="funnel-base">База: 100 {funnel==='warm'?'тёплых контактов':'горячих заявок'}</span>
        </div>
        <div className="funnel-content">
          <div className="funnel-visual">
            {stages.map((stage,i)=><div className="funnel-stage" key={stage.label}>
              <div className="funnel-stage-meta"><span>{String(i+1).padStart(2,'0')} / {stage.label}</span><strong>{stage.value}%</strong></div>
              <div className="funnel-track"><div className={`funnel-fill fill-${i}`} style={{width:`${stage.value}%`}}/></div>
            </div>)}
            <div className="funnel-footnote"><span className="legend-dot purple-dot"/> Доля от исходных 100 обращений</div>
          </div>
          <div className="funnel-result">
            <div className="result-label">ПОЛНАЯ ОПЛАТА ЗА 14 ДНЕЙ</div>
            <div className="result-big">{stages[2].value}<span>%</span></div>
            <div className="result-context">{funnel==='warm'?'7 из 100 тёплых контактов':'43 из 100 горячих заявок'}</div>
            <div className="result-divider"/>
            <div className="result-compare"><span>Конверсия горячих выше</span><strong>в 6,1 раза</strong></div>
            <p>Поэтому скорость реакции особенно важна для горячих заявок: задержка контакта может стоить бизнесу наиболее ценных возможностей.</p>
          </div>
        </div>
      </section>

      <section className="section" id="operations">
        <SectionHeading eyebrow="04 / OPERATIONS" title="Работа с заявками" description="Текущая модель подрядчика: объём действий, время первого касания и ограничения в распределении смен."/>
        <div className="ops-kpis">
          <Metric label="Медиана первого касания" value="8 ч 40 мин" note="От поступления обращения" tone="orange" icon={<Clock3 size={19}/>}/>
          <Metric label="Ответ за 15 минут" value="6%" note="Доля входящих обращений" tone="purple" icon={<Zap size={19}/>}/>
          <Metric label="Ответ за 3 рабочих часа" value="34%" note="Доля входящих обращений" tone="teal" icon={<MessageCircle size={19}/>}/>
          <Metric label="Сначала отвечает автоматика" value="65%" note="Человек подключается позже или не подключается" tone="orange" icon={<Layers3 size={19}/>}/>
        </div>
        <div className="vendor-panel">
          <div className="vendor-title"><div><div className="card-kicker">OUTSOURCED TEAM</div><h3>Текущая команда подрядчика</h3></div><div className="vendor-badge"><Headphones size={15}/> Внешний отдел</div></div>
          <div className="vendor-grid">
            <div className="vendor-stat"><Users size={17}/><strong>12</strong><span>менеджеров в штате</span></div>
            <div className="vendor-stat"><Users size={17}/><strong>9,2</strong><span>в среднем в смене</span></div>
            <div className="vendor-stat"><Phone size={17}/><strong>96</strong><span>попыток звонка / менеджер / день</span></div>
            <div className="vendor-stat"><MessageCircle size={17}/><strong>718</strong><span>сообщений / менеджер / день</span></div>
            <div className="vendor-stat"><Phone size={17}/><strong>128 мин</strong><span>телефон, включая гудки / день</span></div>
            <div className="vendor-stat"><Clock3 size={17}/><strong>6,2 ч</strong><span>зафиксированная активность / день</span></div>
          </div>
          <div className="vendor-note"><span className="note-icon"><ShieldCheck size={16}/></span><span>Средняя численность смены не показывает, сколько менеджеров фактически доступно в вечерний пик. Для оценки покрытия нужны данные по расписанию и распределению обращений внутри дня.</span></div>
        </div>
      </section>

      <section className="section section-alt" id="capacity">
        <SectionHeading eyebrow="05 / CAPACITY MODEL" title="Сколько людей нужно?" description="Расчёт штата на основе заданной потребности в полезной работе — 48 часов в день. Меняйте сценарий и проверяйте покрытие."/>
        <div className="capacity-layout">
          <div className="capacity-calculator">
            <div className="calc-head"><div><div className="card-kicker">LIVE SCENARIO</div><h3>Менеджеров в смене</h3></div><div className="calc-number">{managers}<small> чел.</small></div></div>
            <input className="range-input" type="range" min="3" max="14" step="1" value={managers} onChange={e=>setManagers(Number(e.target.value))} style={{'--range-progress':`${(managers-3)/11*100}%`} as CSSProperties}/>
            <div className="range-labels"><span>3 менеджера</span><span>14 менеджеров</span></div>
            <div className="calc-metrics">
              <div><span>Полезных часов на человека</span><strong>{status.hoursPerManager.toFixed(1)} ч</strong></div>
              <div><span>Мощность смены</span><strong>{status.capacity.toFixed(0)} ч</strong></div>
              <div><span>Потребность</span><strong>48 ч</strong></div>
            </div>
            <div className={`status-box ${status.status}`}>
              <div className="status-icon">{status.status==='deficit'?<ArrowDownRight size={18}/>:status.status==='balance'?<BadgeCheck size={18}/>:<Check size={18}/>}</div>
              <div><strong>{status.status==='deficit'?'Дефицит мощности':status.status==='balance'?'Баланс нагрузки':'Резерв мощности'}</strong><span>{status.status==='deficit'?`Не хватает ${Math.abs(status.difference).toFixed(0)} полезных часов в день.`:status.status==='balance'?`Потребность покрыта. Запас — ${status.difference.toFixed(0)} ч.`:`Запас мощности — ${status.difference.toFixed(0)} полезных часов в день.`}</span></div>
            </div>
            <p className="calc-disclaimer">Допущение: один менеджер обеспечивает 7 полезных часов за смену. Модель не учитывает отдельное распределение нагрузки по часам.</p>
          </div>
          <div className="staffing-card">
            <div className="card-kicker">HEADCOUNT ESTIMATE</div><h3>Расчёт численности штата</h3>
            <div className="staffing-controls">
              <div className="control-label">График работы сотрудника</div>
              <div className="segmented compact"><button className={staffingMode===5?'active':''} onClick={()=>setStaffingMode(5)}>5/2</button><button className={staffingMode===6?'active':''} onClick={()=>setStaffingMode(6)}>6/1</button></div>
              <div className="control-label reserve-label">Резерв на отпуска и болезни <strong>{reserve}%</strong></div>
              <input className="range-input" type="range" min="0" max="30" step="5" value={reserve} onChange={e=>setReserve(Number(e.target.value))} style={{'--range-progress':`${reserve/30*100}%`} as CSSProperties}/>
            </div>
            <div className="headcount-rows">
              <div><span>Расчётная потребность</span><strong>{staff.exact.toFixed(1)} FTE</strong></div>
              <div><span>Базовый штат, округление вверх</span><strong>{staff.base} чел.</strong></div>
              <div className="headcount-total"><span>Штат с резервом</span><strong>{staff.withReserve} <small>чел.</small></strong></div>
            </div>
            <div className="staffing-caption"><Sparkles size={15}/> {staff.base} базовых сотрудников + резерв {reserve}% = {staff.withReserve} человек в штате.</div>
          </div>
        </div>
        <div className="assumption-banner"><div className="assumption-icon"><BadgeCheck size={17}/></div><div><strong>Как считается штат</strong><p>48 ч полезной работы × 7 дней ÷ (7 ч на менеджера × рабочих смен в неделю). Для 5/2: 10 человек до резерва. Для 6/1: 8 человек. Резерв — отдельное управленческое допущение, его можно менять.</p></div></div>
      </section>

      <section className="section decision-section" id="decision">
        <SectionHeading eyebrow="06 / MANAGEMENT DECISION" title="Поэтапный переход" description="Оптимальный путь — не одномоментный отказ от подрядчика, а управляемый переход к гибридной модели."/>
        <div className="decision-grid">
          <div className="decision-main">
            <div className="decision-tag"><span className="live-dot"/> РЕКОМЕНДУЕМЫЙ СЦЕНАРИЙ</div>
            <h3>Собственная команда + внешний резерв на пики.</h3>
            <p>Внутренняя команда получает контроль над скоростью реакции, вечерними сменами и качеством диалога. Подрядчик временно сохраняется для запусков и нестандартных пиков.</p>
            <button className="primary-button" onClick={()=>setRecommendationOpen(true)}>Показать рекомендацию <ChevronDown size={17}/></button>
          </div>
          <div className="decision-aside">
            <div className="decision-number"><span>ЦЕЛЕВОЙ ШТАТ · 5/2</span><strong>12</strong><small>человек · с резервом 20%</small></div>
            <div className="decision-reasons">
              <div><Check size={15}/><span>Рост тёплого потока на 91% за период</span></div>
              <div><Check size={15}/><span>64% обращений — в вечернее окно</span></div>
              <div><Check size={15}/><span>Только 6% получают ответ за 15 минут</span></div>
            </div>
          </div>
        </div>
        <div className="roadmap">
          <div className="roadmap-step"><span className="step-num">01</span><div><strong>Сформировать ядро</strong><p>Нанять и обучить основную команду, определить стандарты обработки.</p></div></div>
          <div className="roadmap-step"><span className="step-num">02</span><div><strong>Перестроить график</strong><p>Усилить вечерний интервал 18:30–22:30, закрепить дежурные смены.</p></div></div>
          <div className="roadmap-step"><span className="step-num">03</span><div><strong>Провести пилот</strong><p>Передать части потока внутренней команде и сравнить SLA и конверсию.</p></div></div>
          <div className="roadmap-step"><span className="step-num">04</span><div><strong>Масштабировать</strong><p>Оставить подрядчика как гибкий резерв на дни живых запусков.</p></div></div>
        </div>
        <div className="caveat"><span className="caveat-mark">!</span><p><strong>Что ещё нужно проверить перед финансовым решением.</strong> В исходных данных нет стоимости подрядчика, зарплат, налогов и инфраструктуры. Поэтому экономию от перехода пока нельзя доказать. Также пиковые запуски (до 690 контактов в день) требуют отдельной модели временного усиления.</p></div>
      </section>
    </main>

    <footer className="footer">
      <a className="brand" href="#top"><span className="brand-mark"><span/></span><span>NOVA<span className="brand-light">SKILL</span></span></a>
      <span>SALES OPERATIONS REPORT · ИЮНЬ—АВГУСТ 2026</span>
      <span>Все данные условные и предоставлены в рамках тестового задания.</span>
    </footer>

    {recommendationOpen && <div className="modal-backdrop" role="presentation" onMouseDown={e=>{if(e.target===e.currentTarget)setRecommendationOpen(false)}}>
      <div className="recommendation-modal" role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <button className="modal-close" aria-label="Закрыть" onClick={()=>setRecommendationOpen(false)}><X size={20}/></button>
        <div className="decision-tag"><span className="live-dot"/> MANAGEMENT RECOMMENDATION</div>
        <h2 id="modal-title">Переходить к собственной команде — поэтапно.</h2>
        <p className="modal-intro">Рекомендуем сформировать внутреннее ядро продаж и сохранить подрядчика как гибкий ресурс для пиковых запусков на период перехода.</p>
        <div className="modal-highlight"><strong>{staffingModel(5,0.2).withReserve} человек</strong><span>ориентир штата при графике 5/2 и резерве 20% на основе заданной потребности 48 полезных часов в день.</span></div>
        <div className="modal-points">
          <div><span>01</span><p><strong>Взять под контроль скорость реакции.</strong> Установить целевой SLA первого человеческого касания и отдельно контролировать горячие заявки.</p></div>
          <div><span>02</span><p><strong>Спроектировать вечерние смены.</strong> Направить большую часть доступной мощности в окно 18:30–22:30, проверив распределение потока по часам.</p></div>
          <div><span>03</span><p><strong>Проверить экономику на пилоте.</strong> Сопоставить стоимость обработки, конверсию и качество внутренней команды с подрядчиком.</p></div>
        </div>
        <div className="modal-warning"><ShieldCheck size={17}/><span>12 человек — расчётная модель, а не окончательный план найма. Перед утверждением нужны данные о стоимости команды, расписании потока и пиковых запусках.</span></div>
        <button className="primary-button full-button" onClick={()=>setRecommendationOpen(false)}>Понятно, вернуться к отчёту <Check size={17}/></button>
      </div>
    </div>}
  </div>
}

export default App
