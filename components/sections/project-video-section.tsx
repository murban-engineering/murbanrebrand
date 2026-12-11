const videoSrc =
  "https://player.vimeo.com/video/1191095730?title=0&byline=0&portrait=0&autopause=0&player_id=0&app_id=58479";

export function ProjectVideoSection() {
  return (
    <section id="projects-video" className="bg-background scroll-mt-4">
      <div className="relative left-1/2 aspect-video w-screen -translate-x-1/2 overflow-hidden bg-[#213164]">
        <iframe
          src={videoSrc}
          title="MURBAN TANK INSPECTION VIDEO"
          width={3840}
          height={2160}
          className="absolute inset-0 h-full w-full border-0"
          referrerPolicy="strict-origin-when-cross-origin"
          allow="autoplay; fullscreen; picture-in-picture; clipboard-write; encrypted-media; web-share"
          allowFullScreen
          loading="lazy"
        />
      </div>
    </section>
  );
}
