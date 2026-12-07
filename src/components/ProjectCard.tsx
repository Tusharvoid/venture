import Image from "next/image";
import { ProjectItem } from "@/data/site";
const photos = {
  highrise: "gen/residential-audit.webp",
  peb: "gen/industrial-shed.webp",
  jacketing: "gen/column-jacketing.webp",
  itpark: "gen/commercial-hospital.webp",
  heritage: "gen/core-cutting.webp",
  warehouse: "gen/rebound-hammer.webp",
};
const photoDescriptions: Partial<Record<ProjectItem['svgType'], string>> = {
  highrise: 'Illustrative image of an existing residential apartment tower with concrete balconies and columns',
  peb: 'Illustrative image of a manufacturing shed with exposed steel frames, crane girders, and roof trusses',
};
export function ProjectCard({
  project,
  showHighlights = false,
}: {
  project: ProjectItem;
  showHighlights?: boolean;
}) {
  return (
    <article className="p-card" data-cursor="View">
      <div className="p-thumb">
        <Image
          src={`/images/${photos[project.svgType]}`}
          alt={photoDescriptions[project.svgType] ?? `Illustrative site photograph for ${project.badge.toLowerCase()}`}
          style={project.svgType === 'highrise' ? { objectPosition: 'center 18%' } : undefined}
          fill
          sizes="(max-width: 700px) 90vw, 45vw"
        />
        <span className="image-disclaimer">Illustrative image</span>
      </div>
      <div className="p-body">
        <div className="p-location">{project.badge}</div>
        <h3>{project.title}</h3>
        <div className="p-place">{project.location}</div>
        <p>{project.description}</p>
        {showHighlights && (
          <ul className="p-highlights">
            {project.highlights.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        <div className="p-meta">
          {project.meta.map((m) => (
            <span key={m.label}>
              <b>{m.label}:</b> {m.value}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
