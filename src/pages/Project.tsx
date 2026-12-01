import { useParams, Navigate, Link } from "react-router-dom";
import { ArrowLeft, ArrowUpRight } from "lucide-react";
import { Layout } from "@/components/Layout";
import { projects } from "@/data/projects";
import { getAudioEmbedUrl } from "@/lib/audioEmbed";
import { ProjectVideoPlayer } from "@/components/ProjectVideoPlayer";

const Project = () => {
  const { id } = useParams();
  const project = projects.find((p) => p.id === id);

  if (!project) {
    return <Navigate to="/work" replace />;
  }

  const audioDemos = project.audioDemos ?? [];

  return (
    <Layout noPadding headerRevealMode showEchelonFooter>
      {/* Hero - Full Screen */}
      <section className="relative h-screen overflow-hidden">
        <img
          src={project.coverImage}
          alt={project.title}
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-background/50" />

        {/* Centered Title */}
        <div className="absolute inset-0 flex items-center justify-center z-10">
          <h1 className="font-display text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-bold tracking-tight text-foreground text-center px-4 animate-fade-in">
            {project.title}
          </h1>
        </div>

        {/* Bottom Info */}
        <div className="absolute bottom-8 left-0 right-0 z-10 container-wide">
          <div className="flex justify-between items-end">
            {/* Date */}
            <div className="text-label text-muted-foreground font-mono">
              {project.year}
            </div>

            {/* Tags */}
            <div className="flex gap-2 sm:gap-3 flex-wrap justify-end">
              {project.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] md:text-xs uppercase tracking-widest px-3 py-1 rounded-full border border-foreground/30 bg-background/40 backdrop-blur-sm text-foreground/90"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
      {/* Project Video Player(s) — same cinematic player as the landing page showreel.
          Shows one player per entry when the project has a "videos" list,
          or the single "videoUrl" player as before. */}
      {(project.videoUrl || (project.videos && project.videos.length > 0)) && (
        <section className="container-wide pt-12 md:pt-16">
          <ProjectVideoPlayer
            url={project.videoUrl}
            videos={project.videos}
            title={project.title}
            year={project.year}
            coverImage={project.coverImage}
          />
        </section>
      )}



      {/* Project Info */}
      <section className="container-wide py-16 md:py-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 md:gap-20">
          {/* Details */}
          <div className="space-y-8">
            {project.client && (
              <div>
                <p className="text-label text-earth-orange font-semibold mb-2">Client</p>
                <p className="font-medium text-foreground">{project.client}</p>
              </div>
            )}
            <div>
              <p className="text-label text-earth-orange font-semibold mb-2">Year</p>
              <p className="font-mono text-muted-foreground">{project.year}</p>
            </div>
            <div>
              <p className="text-label text-earth-orange font-semibold mb-2">Categories</p>
              <div className="flex flex-wrap gap-2">
                {project.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-xs border border-separator/80 rounded px-3 py-1 bg-gradient-to-r from-secondary/60 to-secondary/30"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="md:col-span-2">
            <p className="text-lg sm:text-xl md:text-2xl leading-relaxed text-muted-foreground whitespace-pre-line">
              {project.description}
            </p>

            {project.implementation && (
              <div className="mt-10 p-6 sm:p-8 rounded-2xl border border-separator/80 card-gradient space-y-4 shadow-lg">
                <span className="text-label text-earth-orange font-semibold block">
                  Technical Audio &amp; Implementation
                </span>
                <h3 className="font-display text-2xl font-bold text-foreground">
                  {project.implementation.title}
                </h3>
                <p className="text-base sm:text-lg leading-relaxed text-muted-foreground">
                  {project.implementation.description}
                </p>
                <div className="flex flex-wrap gap-2 pt-1">
                  {project.implementation.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[10px] sm:text-xs font-mono uppercase tracking-widest px-3 py-1 rounded border border-earth-orange/30 bg-gradient-to-r from-earth-orange/15 to-transparent text-foreground/90"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}

            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 mt-10 rounded-full px-7 py-3 text-xs uppercase tracking-wider btn-gradient-amber group shadow-md"
              >
                <span>{project.linkLabel ?? "View project"}</span>
                <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
            )}
          </div>
        </div>
      </section>

      {/* Listen — embedded audio demos */}
      {audioDemos.length > 0 && (
        <section className="container-wide pb-24">
          <h2 className="text-label mb-8">Listen</h2>
          <div className="space-y-8 max-w-3xl">
            {audioDemos.map((demo) => {
              const embedUrl = getAudioEmbedUrl(demo.url);
              if (!embedUrl) {
                return (
                  <a
                    key={demo.title}
                    href={demo.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-2 border border-separator px-5 py-4 text-sm uppercase tracking-widest hover-highlight group"
                  >
                    <span>{demo.title}</span>
                    <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                  </a>
                );
              }
              return (
                <div key={demo.title} className="space-y-3">
                  <p className="text-sm uppercase tracking-widest text-muted-foreground">
                    {demo.title}
                  </p>
                  <div className="border border-separator">
                    <iframe
                      src={embedUrl}
                      title={demo.title}
                      className="w-full"
                      height="166"
                      allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
                      loading="lazy"
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* Gallery */}
      <section className="container-wide pb-24">
        <div className="space-y-8 md:space-y-12">
          {project.images.map((image, index) => (
            <div
              key={index}
              className="image-reveal animate-fade-in-up"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <img
                src={image}
                alt={`${project.title} - ${index + 1}`}
                className="w-full"
              />
            </div>
          ))}
        </div>
      </section>

      {/* Back Link */}
      <section className="container-wide pb-24">
        <Link
          to="/work"
          className="inline-flex items-center gap-3 text-muted-foreground hover-highlight group"
        >
          <ArrowLeft size={20} className="transition-transform group-hover:-translate-x-1" />
          <span>Back to projects</span>
        </Link>
      </section>
    </Layout>
  );
};

export default Project;
