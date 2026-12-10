import Image from "next/image";
import { capabilityMaps, projectMarks, type Tool } from "@/content/specialist-capabilities";
import { specialists } from "@/content/specialists";
import { asset } from "@/lib/site";
import { AgentGlyph } from "./agent-glyph";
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

function jumpTo(id: string) {
  const heading = document.getElementById(id);
  heading?.focus({ preventScroll: true });
  heading?.scrollIntoView({ block: "start" });
}

export function SpecialistPanel({ id }: { id: SpecialistId }) {
  const { name, examples } = specialists[id];
  const { skills, directExample, groups } = capabilityMaps[id];
  const skillsId = id + "-skills";
  const toolsId = id + "-tools";

  return (
    <div className={styles.panelLayout}>
      <div className={styles.catalog}>
        <div className={styles.callDiagram} role="group" aria-label={name + " agent call paths"}>
          <div className={styles.origin}>
            <AgentGlyph id={id} />
            <strong>{name} agent</strong>
          </div>
          <div className={styles.routes}>
            <button type="button" aria-controls={skillsId} onClick={() => jumpTo(skillsId)}>
              <span>
                Run a skill <span aria-hidden="true">→</span> use tools
              </span>
            </button>
            <button type="button" aria-controls={toolsId} onClick={() => jumpTo(toolsId)}>
              Call a tool directly
            </button>
          </div>
        </div>
        <section aria-labelledby={skillsId}>
          <h3 id={skillsId} tabIndex={-1} className={styles.panelHeading}>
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
          <h3 id={toolsId} tabIndex={-1} className={styles.panelHeading}>
            Tools
          </h3>
          <p className={styles.directNote}>{directExample}</p>
          <dl className={styles.toolGroups}>
            {groups.map((group) => (
              <div key={group.name}>
                <dt>{group.name}</dt>
                <dd>
                  <ul className={styles.toolList}>
                    {group.tools.map((tool) => (
                      <li key={tool.id}>
                        <ToolLabel tool={tool} />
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
                sizes="(max-width: 800px) 90vw, 33vw"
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
