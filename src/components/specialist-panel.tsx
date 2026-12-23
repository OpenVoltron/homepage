import Image from "next/image";
import { capabilityMaps, projectMarks, type Tool } from "@/content/specialist-capabilities";
import { specialists } from "@/content/specialists";
import { asset } from "@/lib/site";
import { SkillIllustration, ToolMark } from "./specialist-art";
import styles from "./architecture.module.css";

type SpecialistId = keyof typeof specialists;

function ToolLabel({ tool }: { tool: Tool }) {
  const logo = tool.logo && projectMarks[tool.logo];
  return (
    <span className={styles.toolLabel} title={tool.id}>
      {logo ? (
        <Image
          src={asset("/images/projects/" + logo.file)}
          alt={logo.owner === tool.label ? "" : logo.owner}
          width={logo.width}
          height={logo.height}
          className={tool.logo === "nvidia" ? styles.darkPlate : styles.logoPlate}
        />
      ) : (
        <ToolMark icon={tool.icon} />
      )}
      <span>{tool.label}</span>
    </span>
  );
}

export function SpecialistPanel({ id }: { id: SpecialistId }) {
  const { name, examples } = specialists[id];
  const { skills, groups } = capabilityMaps[id];
  const skillsId = id + "-skills";
  const toolsId = id + "-tools";

  return (
    <div className={styles.panelLayout}>
      <div className={styles.catalog}>
        <section aria-labelledby={skillsId}>
          <h3 id={skillsId} className={styles.panelHeading}>
            Skills
          </h3>
          <ul className={styles.skillList}>
            {skills.map((skill) => (
              <li key={skill.art} className={styles.skillCard}>
                <div className={styles.skillIntro}>
                  <div className={styles.skillArt}>
                    <SkillIllustration art={skill.art} />
                  </div>
                  <div>
                    <h4>{skill.name}</h4>
                    <p>{skill.description}</p>
                  </div>
                </div>
                {skill.scope && (
                  <div className={styles.skillScopes}>
                    <span>Inspection scope</span>
                    <ul aria-label="Inspection scopes">
                      {skill.scope.map((scope) => (
                        <li key={scope.label}>
                          <ToolMark icon={scope.icon} />
                          {scope.label}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
                {id === "vision" && skill.scope && (
                  <p className={styles.scopeNote}>One registered skill · scope selected per task</p>
                )}
                <div className={styles.skillUses}>
                  <span className={styles.relation}>
                    {skill.relation} <span aria-hidden="true">→</span>
                  </span>
                  <ul className={styles.toolList}>
                    {skill.uses.map((tool) => (
                      <li key={tool.id}>
                        <ToolLabel tool={tool} />
                      </li>
                    ))}
                  </ul>
                </div>
              </li>
            ))}
          </ul>
        </section>
        <section aria-labelledby={toolsId}>
          <h3 id={toolsId} className={styles.panelHeading}>
            Tools
          </h3>
          <dl className={styles.toolGroups}>
            {groups.map((group) => (
              <div key={group.name}>
                <dt>{group.name}</dt>
                <dd>
                  <ul className={styles.toolList} data-flow={group.flow || undefined}>
                    {group.tools.map((tool) => (
                      <li
                        className={tool.detail ? styles.detailedTool : undefined}
                        data-inventory-tool={tool.detail ? tool.id : undefined}
                        key={tool.id}
                      >
                        <ToolLabel tool={tool} />
                        {tool.detail && <p>{tool.detail}</p>}
                      </li>
                    ))}
                  </ul>
                </dd>
              </div>
            ))}
          </dl>
        </section>
      </div>
      <section className={styles.examples} aria-labelledby={id + "-examples"}>
        <h3 className={styles.panelHeading} id={id + "-examples"}>
          Examples
        </h3>
        {examples.map((example) => (
          <article className={styles.example} key={example.title}>
            <h4>{example.title}</h4>
            <ol className={styles.callPath} aria-label="Call path">
              <li>{name}</li>
              {example.steps.map((step) => (
                <li key={step.name}>
                  <span aria-hidden="true">→ </span>
                  <span className="sr-only">{step.kind} </span>
                  {step.name}
                </li>
              ))}
            </ol>
            <figure>
              <Image
                className={styles.exampleImage}
                src={asset(example.src)}
                alt={example.alt}
                width={750}
                height={500}
                sizes="(max-width: 680px) 90vw, (max-width: 1050px) 45vw, 33vw"
              />
              <figcaption>{example.caption}</figcaption>
            </figure>
            {example.project && (
              <a className={styles.projectLink} href={example.project.url}>
                {example.project.logo && (
                  <Image
                    src={asset(example.project.logo.src)}
                    alt=""
                    width={example.project.logo.width}
                    height={example.project.logo.height}
                    className={example.project.logo.darkPlate ? styles.darkPlate : undefined}
                  />
                )}
                {example.project.name}
                <span aria-hidden="true">↗</span>
              </a>
            )}
          </article>
        ))}
      </section>
    </div>
  );
}
