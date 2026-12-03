type EducationItem = {
  period: string
  school: string
  degree: string
  detail?: string
}

type ExperienceItem = {
  period: string
  organization: string
  role: string
  detail: string
}

type ProjectItem = {
  name: string
  description: string
}

const profile = {
  name: '缪东旭（Miaopx）',
  intro: '机器人系统技术负责人，从自动驾驶量产系统走到机器人完整任务。',
  focus: [
    '机器人系统交付',
    '具身模型微调与真机适配',
    '数据评测',
    '受控 Agent 执行',
  ],
}

const education: EducationItem[] = [
  {
    period: '2016-2018',
    school: '天津大学',
    degree: '软件工程硕士',
    detail: '主动视觉与机器人方向',
  },
  {
    period: '2012-2016',
    school: '西安电子科技大学',
    degree: '软件工程本科',
  },
]

const experiences: ExperienceItem[] = [
  {
    period: '2025.03-2026.10',
    organization: '小米汽车机器人实验室',
    role: '高级算法工程师',
    detail: '整机系统集成、模型部署与真机适配',
  },
  {
    period: '2021.08-2025.03',
    organization: '小米汽车自动驾驶部',
    role: '感知系统团队负责人',
    detail: '从 0 到 1 组建感知系统团队，负责量产交付',
  },
  {
    period: '2019.03-2021.07',
    organization: 'DeepMotion.ai',
    role: '算法工程师',
    detail: '自动驾驶与泊车算法，泊车合作项目交付负责人',
  },
]

const projects: ProjectItem[] = [
  {
    name: 'Roboclaws',
    description: '面向机器人开放任务受控执行框架',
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

export default function App() {
  return (
    <>
      <header className="hero">
        <p className="hero__eyebrow">基本信息</p>
        <h1 className="hero__name">{profile.name}</h1>
        <p className="hero__intro">{profile.intro}</p>

        <div className="hero__focus">
          <h2 className="hero__focus-title">现在关注</h2>
          <ul className="focus-list">
            {profile.focus.map((item) => (
              <li className="focus-list__item" key={item}>
                {item}
              </li>
            ))}
          </ul>
        </div>

        <a className="hero__action" href="#projects">
          查看项目
        </a>
      </header>

      <section className="section" aria-labelledby="education-title">
        <h2 className="section__title" id="education-title">
          教育
        </h2>
        <ul className="timeline">
          {education.map((item) => (
            <li className="timeline__item" key={item.period}>
              <p className="timeline__period">{item.period}</p>
              <div className="timeline__body">
                <h3 className="timeline__title">
                  {item.school}
                  <span className="timeline__role">{item.degree}</span>
                </h3>
                {item.detail ? (
                  <p className="timeline__detail">{item.detail}</p>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="section" aria-labelledby="experience-title">
        <h2 className="section__title" id="experience-title">
          工作经历
        </h2>
        <ul className="timeline">
          {experiences.map((item) => (
            <li className="timeline__item" key={item.period}>
              <p className="timeline__period">{item.period}</p>
              <div className="timeline__body">
                <h3 className="timeline__title">
                  {item.organization}
                  <span className="timeline__role">{item.role}</span>
                </h3>
                <p className="timeline__detail">{item.detail}</p>
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="projects" id="projects" aria-labelledby="projects-title">
        <h2 className="projects__title" id="projects-title">
          项目与开源
        </h2>
        <ul className="projects__list">
          {projects.map((project) => (
            <li className="project-card" key={project.name}>
              <h3 className="project-card__name">{project.name}</h3>
              <p className="project-card__description">{project.description}</p>
            </li>
          ))}
        </ul>
      </section>
    </>
  )
}
