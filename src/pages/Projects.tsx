import { Link, useParams } from "react-router-dom";
import { MapPin, CheckCircle } from "lucide-react";
import { PROJECTS, BLOG_POSTS } from "../data/siteData";

/** Project category -> the guide that explains the approvals behind this kind of work. */
const CATEGORY_GUIDE: Record<string, string> = {
  "MEP Contracting": "how-to-get-dewa-approval-dubai",
  "Authority Approvals": "dubai-civil-defence-approval-guide",
  "Fit-out Services": "office-fit-out-approval-dubai-checklist",
};
import { HeroBackdrop } from "../components/Artwork";
import ProjectThumb from "../components/ProjectThumb";
import Breadcrumbs from "../components/Breadcrumbs";
import CTASection from "../components/CTASection";

export function ProjectsOverview() {
  return (
    <div>
      <section className="relative py-20 bg-slate-900 overflow-hidden">
        <HeroBackdrop variant="projects-1" />
        <div className="max-w-7xl mx-auto px-4 relative z-10">
          <Breadcrumbs items={[{ label: "Projects" }]} />
          <h1 className="text-4xl md:text-5xl font-bold text-white mb-4" style={{ fontFamily: "Montserrat, Inter, system-ui, sans-serif" }}>
            Case Studies & Projects
          </h1>
          <p className="text-lg text-slate-300 max-w-2xl">
            Completed Megavolt work with site photos: factory LV panels, EV chargers, warehouse and shop metering, distribution boards and fit-outs across Dubai and Sharjah.
          </p>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({
        "@context": "https://schema.org", "@type": "ItemList",
        name: "Megavolt case studies and projects",
        itemListElement: PROJECTS.map((p, i) => ({ "@type": "ListItem", position: i + 1, name: p.title, url: `https://megavolt.ae/projects/${p.slug}` })),
      }) }} />
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((p) => (
              <Link
                key={p.id}
                to={`/projects/${p.slug}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm card-hover border border-slate-100"
              >
                <div className="relative overflow-hidden h-52">
                  <ProjectThumb project={p} />
                  <div className="absolute top-3 left-3 bg-amber-500 text-slate-900 text-xs font-bold px-3 py-1 rounded-full">
                    {p.category}
                  </div>
                </div>
                <div className="p-6">
                  <h3 className="font-bold text-slate-900 mb-2 group-hover:text-amber-700 transition-colors">
                    {p.title}
                  </h3>
                  <div className="flex items-center gap-1.5 text-sm text-slate-500 mb-3">
                    <MapPin size={14} /> {p.location}
                  </div>
                  <p className="text-sm text-slate-600 line-clamp-2">{p.scope}</p>
                  <div className="flex flex-wrap gap-1.5 mt-4">
                    {p.authorities.map((a) => (
                      <span key={a} className="authority-badge">{a}</span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}

export function ProjectDetail() {
  const { slug } = useParams();
  const project = PROJECTS.find((p) => p.slug === slug);

  if (!project) {
    return (
      <div className="py-20 text-center">
        <h1 className="text-2xl font-bold text-slate-900">Project not found</h1>
        <Link to="/projects" className="text-amber-700 mt-4 inline-block">← Back to Projects</Link>
      </div>
    );
  }

  const guide = BLOG_POSTS.find((p) => p.slug === CATEGORY_GUIDE[project.category]);
  const others = PROJECTS.filter((p) => p.id !== project.id);
  const related = [
    ...others.filter((p) => p.category === project.category),
    ...others.filter((p) => p.category !== project.category),
  ].slice(0, 3);

  return (
    <div>
      <section className="relative h-[400px] overflow-hidden">
        <HeroBackdrop variant={`project-${project.slug}`} />
        <div className="max-w-7xl mx-auto px-4 relative z-10 h-full flex flex-col justify-end pb-12">
          <Breadcrumbs items={[{ label: "Projects", path: "/projects" }, { label: project.title }]} />
          <div className="bg-amber-500 text-slate-900 text-xs font-bold px-3 py-1 rounded-full inline-block w-fit mb-3">
            {project.category}
          </div>
          <h1 className="text-3xl md:text-5xl font-bold text-white max-w-3xl" style={{ fontFamily: "Montserrat, Inter, system-ui, sans-serif" }}>
            {project.title}
          </h1>
          <div className="flex items-center gap-4 text-slate-300 mt-3">
            <span className="flex items-center gap-1.5"><MapPin size={16} /> {project.location}</span>
          </div>
        </div>
      </section>

      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify([
        { "@context": "https://schema.org", "@type": "Article", headline: `${project.title} — Case Study`,
          description: `${project.location}: ${project.scope}.`,
          image: project.image ? `https://megavolt.ae${project.image}` : undefined,
          author: { "@id": "https://megavolt.ae/#business" },
          publisher: { "@id": "https://megavolt.ae/#business" },
          inLanguage: "en-AE",
          mainEntityOfPage: `https://megavolt.ae/projects/${project.slug}`,
          about: [project.category, project.location, ...project.authorities] },
        { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [
          { "@type": "ListItem", position: 1, name: "Home", item: "https://megavolt.ae/" },
          { "@type": "ListItem", position: 2, name: "Case Studies & Projects", item: "https://megavolt.ae/projects" },
          { "@type": "ListItem", position: 3, name: project.title, item: `https://megavolt.ae/projects/${project.slug}` } ] },
      ]) }} />
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-4">
          <div className="grid md:grid-cols-3 gap-4 mb-10">
            <div className="bg-slate-50 rounded-xl p-5">
              <div className="text-sm text-slate-500">Location</div>
              <div className="font-bold text-slate-900 mt-1">{project.location}</div>
            </div>
            <div className="bg-slate-50 rounded-xl p-5">
              <div className="text-sm text-slate-500">Category</div>
              <div className="font-bold text-slate-900 mt-1">{project.category}</div>
            </div>
            <div className="bg-slate-50 rounded-xl p-5">
              <div className="text-sm text-slate-500">Authorities</div>
              <div className="font-bold text-slate-900 mt-1">{project.authorities.join(", ") || "—"}</div>
            </div>
          </div>

          {project.image && (
            <figure className="mb-10">
              <img
                src={project.image}
                alt={project.imageAlt || project.title}
                width={400}
                height={360}
                loading="lazy"
                decoding="async"
                className="w-full max-h-[520px] object-contain bg-slate-100 rounded-2xl border border-slate-200"
              />
              <figcaption className="text-sm text-slate-500 mt-2">
                Site photo: {project.title}, {project.location}
              </figcaption>
            </figure>
          )}

          <h2 className="text-2xl font-bold text-slate-900 mb-4">What the Work Involved</h2>
          <p className="text-slate-600 text-lg leading-relaxed">{project.scope}.</p>
          {project.details && (
            <p className="text-slate-600 text-lg leading-relaxed mt-4">{project.details}</p>
          )}

          {project.authorities.length > 0 && (
            <>
              <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Authority Approvals</h2>
              <div className="flex flex-wrap gap-2">
                {project.authorities.map((a) => (
                  <span key={a} className="authority-badge">{a}</span>
                ))}
              </div>
            </>
          )}

          {project.results && (
            <>
              <h2 className="text-2xl font-bold text-slate-900 mt-8 mb-4">Outcome</h2>
              <div className="bg-green-50 border border-green-200 rounded-xl p-6">
                <CheckCircle size={24} className="text-green-500 mb-2" />
                <p className="text-slate-700 text-lg">{project.results}</p>
              </div>
            </>
          )}

          {project.service && (
            <p className="mt-8 text-slate-700">
              Related service:{" "}
              <Link to={project.service.path} className="text-amber-700 font-semibold hover:underline">
                {project.service.label}
              </Link>
            </p>
          )}

          {guide && (
            <p className="mt-4 text-slate-700">
              Related guide:{" "}
              <Link to={`/blog/${guide.slug}`} className="text-amber-700 font-semibold hover:underline">
                {guide.title}
              </Link>
            </p>
          )}

          <p className="mt-4 text-slate-700">
            Authority approvals for work like this are handled by our approvals division,{" "}
            <a href="https://www.uaeapprovalhub.com/case-studies/" className="text-amber-700 font-semibold hover:underline">
              UAE Approval Hub case studies
            </a>.
          </p>

          <div className="flex flex-wrap gap-2 mt-8">
            {project.tags.map((t) => (
              <span key={t} className="bg-amber-100 text-amber-700 text-sm px-3 py-1 rounded-full">
                #{t}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Related projects */}
      <section className="py-16 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-2xl font-bold text-slate-900 mb-8">Related Projects</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {related.map((p) => (
              <Link
                key={p.id}
                to={`/projects/${p.slug}`}
                className="group bg-white rounded-2xl overflow-hidden shadow-sm card-hover border border-slate-100"
              >
                <div className="relative overflow-hidden h-40">
                  <ProjectThumb project={p} />
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-slate-900 group-hover:text-amber-700 transition-colors text-sm">{p.title}</h3>
                  <div className="flex items-center gap-1 text-xs text-slate-500 mt-1">
                    <MapPin size={12} /> {p.location}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <CTASection />
    </div>
  );
}
