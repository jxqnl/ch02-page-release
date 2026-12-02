import { useEffect } from 'react'

const education = [
  {
    period: '2016–2018',
    org: '天津大学',
    role: '软件工程硕士',
    detail: '主动视觉与机器人方向',
  },
  {
    period: '2012–2016',
    org: '西安电子科技大学',
    role: '软件工程本科',
    detail: '',
  },
]

const experience = [
  {
    period: '2025.03–2026.10',
    org: '小米汽车机器人实验室',
    role: '高级算法工程师',
    detail: '整机系统集成、模型部署与真机适配',
  },
  {
    period: '2021.08–2025.03',
    org: '小米汽车自动驾驶部',
    role: '感知系统团队负责人',
    detail: '从 0 到 1 组建感知系统团队，负责量产交付',
  },
  {
    period: '2019.03–2021.07',
    org: 'DeepMotion.ai',
    role: '算法工程师',
    detail: '自动驾驶与泊车算法，泊车合作项目交付负责人',
  },
]

const projects = [
  {
    name: 'RoboClaws',
    description: '面向机器人开放任务的受控执行框架',
  },
  {
    name: 'RoboHarness',
    description: '面向机器人研发 Agent 的仿真测试与验收框架',
  },
  {
    name: 'intuitive-flow',
    description: '把 Agent 软件工程方法整理成稳定流程的开源总结',
  },
]

const navItems = [
  { href: '#intro', label: '简介' },
  { href: '#education', label: '教育' },
  { href: '#experience', label: '经历' },
  { href: '#projects', label: '项目' },
]

export default function App() {
  // 滚动淡入：元素进入视口后加 is-visible，展示完成后取消观察。
  useEffect(() => {
    const targets = Array.from(document.querySelectorAll<HTMLElement>('[data-reveal]'))

    const reduceMotion =
      typeof window.matchMedia === 'function' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches

    if (typeof IntersectionObserver === 'undefined' || reduceMotion) {
      targets.forEach((target) => target.classList.add('is-visible'))
      return
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        })
      },
      { threshold: 0.15, rootMargin: '0px 0px -8% 0px' },
    )

    targets.forEach((target) => observer.observe(target))

    return () => observer.disconnect()
  }, [])

  // 侧栏当前节高亮：取穿过视口中线的段落作为 active。
  useEffect(() => {
    const sections = Array.from(document.querySelectorAll<HTMLElement>('main .panel'))
    const links = Array.from(document.querySelectorAll<HTMLAnchorElement>('.sidebar__nav a'))

    if (!sections.length || !links.length) return

    const applyActive = (id: string) => {
      links.forEach((link) => {
        const isActive = link.getAttribute('href') === `#${id}`
        link.classList.toggle('is-active', isActive)
        if (isActive) link.setAttribute('aria-current', 'true')
        else link.removeAttribute('aria-current')
      })
    }

    if (typeof IntersectionObserver === 'undefined') {
      applyActive('intro')
      return
    }

    const ratios = new Map<string, number>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          ratios.set((entry.target as HTMLElement).id, entry.intersectionRatio)
        })

        let activeId = ''
        let activeRatio = 0
        ratios.forEach((ratio, id) => {
          if (ratio > activeRatio) {
            activeRatio = ratio
            activeId = id
          }
        })

        if (activeId) applyActive(activeId)
      },
      { rootMargin: '-45% 0px -45% 0px' },
    )

    sections.forEach((section) => observer.observe(section))

    return () => observer.disconnect()
  }, [])

  return (
    <>
      <aside className="sidebar">
        <nav className="sidebar__nav" aria-label="章节导航">
          <ul>
            {navItems.map((item) => (
              <li key={item.href}>
                <a href={item.href}>{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>
      </aside>

      <main className="wrapper">
        <section className="panel panel--intro" id="intro" aria-labelledby="intro-title">
          <div className="panel__inner" data-reveal>
            <p className="hero__alias">MiaoDX</p>
            <h1 className="hero__name" id="intro-title">缪东旭</h1>
            <p className="hero__intro">
              机器人系统技术负责人，从自动驾驶量产系统走到机器人完整任务。
            </p>

            <div className="hero__focus">
              <span className="hero__focus-label">现在关注</span>
              <ul className="hero__focus-list">
                <li>机器人系统交付</li>
                <li>具身模型微调与真机适配</li>
                <li>数据评测</li>
                <li>受控 Agent 执行</li>
              </ul>
            </div>

            <a className="hero__action" href="#experience">
              看经历
            </a>
          </div>
        </section>

        <section className="panel panel--education" id="education" aria-labelledby="education-title">
          <div className="panel__inner">
            <h2 className="section__title" id="education-title" data-reveal>
              教育
            </h2>
            <ul className="entries">
              {education.map((entry, index) => (
                <li
                  className="entry-card"
                  key={entry.period}
                  data-reveal
                  style={{ transitionDelay: `${index * 90}ms` }}
                >
                  <p className="entry-card__period">{entry.period}</p>
                  <h3 className="entry-card__org">{entry.org}</h3>
                  <p className="entry-card__role">
                    {entry.detail ? `${entry.role}：${entry.detail}` : entry.role}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="panel panel--experience" id="experience" aria-labelledby="experience-title">
          <div className="panel__inner">
            <h2 className="section__title" id="experience-title" data-reveal>
              工作经历
            </h2>
            <ul className="entries">
              {experience.map((entry, index) => (
                <li
                  className="entry-card"
                  key={entry.period}
                  data-reveal
                  style={{ transitionDelay: `${index * 90}ms` }}
                >
                  <p className="entry-card__period">{entry.period}</p>
                  <h3 className="entry-card__org">{entry.org}</h3>
                  <p className="entry-card__role">
                    {entry.detail ? `${entry.role}：${entry.detail}` : entry.role}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="panel panel--projects" id="projects" aria-labelledby="projects-title">
          <div className="panel__inner">
            <h2 className="section__title" id="projects-title" data-reveal>
              项目与开源
            </h2>
            <ul className="projects__list">
              {projects.map((project, index) => (
                <li
                  className="project-card"
                  key={project.name}
                  data-reveal
                  style={{ transitionDelay: `${index * 90}ms` }}
                >
                  <h3 className="project-card__name">{project.name}</h3>
                  <p className="project-card__description">{project.description}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="footer">
        <div className="footer__inner" data-reveal>
          <p className="footer__copyright">© 2026 缪东旭</p>
          <p className="footer__credit">
            风格参考{' '}
            <a href="https://html5up.net/hyperspace" target="_blank" rel="noreferrer">
              HTML5 UP Hyperspace 模板（CC BY 3.0）
            </a>
          </p>
        </div>
      </footer>
    </>
  )
}
