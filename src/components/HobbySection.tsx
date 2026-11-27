import { useEffect, useRef, useState } from "react";
import { Badge } from "@cloudflare/kumo/components/badge";
import { LayerCard } from "@cloudflare/kumo/components/layer-card";
import { Text } from "@cloudflare/kumo/components/text";
import { SectionHeading } from "./SectionHeading";

const hobbies = [
  {
    title: "Homelab",
    badge: "Infrastructure",
    image: "/assets/hobby-homelab.jpg",
    imageAlt: "Home server rack with networking gear and patch cables",
    copy: "Running a compact rack at home to test Linux, virtualization, routing, and self-hosted services before they ever touch production. It is where I break things safely, tune storage and networking, and learn how hardware behaves under real load.",
  },
  {
    title: "Assembling a PC",
    badge: "Hardware",
    image: "/assets/hobby-pc.jpg",
    imageAlt: "Custom PC build and clean desk setup",
    copy: "From picking parts and balancing airflow to routing cables cleanly, building PCs is how I unwind away from the terminal. Every build is a small exercise in thermals, acoustics, and making hardware feel intentional.",
  },
];

export function HobbySection() {
  const [active, setActive] = useState(0);
  const [scrollProgress, setScrollProgress] = useState(0);
  const scrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = scrollRef.current;
    if (!container) return;

    let frame = 0;

    const update = () => {
      frame = 0;
      const rect = container.getBoundingClientRect();
      const travel = Math.max(container.offsetHeight - window.innerHeight, 1);
      const progress = Math.min(1, Math.max(0, -rect.top / travel));
      setScrollProgress(progress);
      const next = Math.min(
        hobbies.length - 1,
        Math.floor(progress * hobbies.length),
      );
      setActive((current) => (current === next ? current : next));
    };

    const schedule = () => {
      if (!frame) {
        frame = window.requestAnimationFrame(update);
      }
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);

    return () => {
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <section
      id="hobby"
      className="border-t border-kumo-hairline py-20 sm:py-24"
    >
      <div className="container-page">
        <div ref={scrollRef} className="relative h-[165vh]">
          <div className="sticky top-20">
            <div className="mb-6">
              <SectionHeading
                eyebrow="Our hobby"
                title="Hardware, racks, and custom builds"
                description="Outside of writing backend code, I spend my time tinkering with physical servers, home networking, and custom PC hardware."
              />
            </div>

            <div className="hobby-stage relative mx-auto h-[clamp(440px,54svh,500px)] max-w-5xl sm:h-[clamp(500px,64svh,620px)]">
              {hobbies.map((hobby, index) => {
                const offset = index - active;
                const isActive = offset === 0;

                return (
                  <article
                    key={hobby.title}
                    className="hobby-card absolute inset-0"
                    aria-hidden={!isActive}
                    style={{
                      transform: `translateX(${offset * 10}%) translateZ(${
                        isActive ? 0 : -160
                      }px) rotateY(${offset * -18}deg) scale(${
                        isActive ? 1 : 0.94
                      })`,
                      opacity: isActive ? 1 : 0.32,
                      zIndex: isActive ? 2 : 1,
                    }}
                  >
                    <LayerCard className="h-full overflow-hidden p-0">
                      <div className="grid h-full md:grid-cols-[1.08fr_0.92fr]">
                        <div
                          className="relative min-h-[150px] overflow-hidden border-b border-kumo-hairline bg-kumo-base md:min-h-0 md:border-b-0 md:border-r"
                          style={{ perspective: "1100px" }}
                        >
                          {index === 0 ? (
                            <div
                              className="relative h-full w-full transition-transform duration-150 ease-out"
                              style={{
                                transformStyle: "preserve-3d",
                                transform: `rotateY(${Math.min(
                                  180,
                                  Math.max(0, ((scrollProgress - 0.12) / 0.32) * 180),
                                ).toFixed(1)}deg)`,
                              }}
                            >
                              <img
                                src={hobby.image}
                                alt={hobby.imageAlt}
                                loading="lazy"
                                decoding="async"
                                className="absolute inset-0 h-full w-full object-cover object-center"
                                style={{ backfaceVisibility: "hidden" }}
                              />
                              <div
                                className="absolute inset-0 flex items-center justify-center bg-white p-3"
                                style={{
                                  backfaceVisibility: "hidden",
                                  transform: "rotateY(180deg)",
                                }}
                              >
                                <img
                                  src="/assets/homelab-topology.jpg"
                                  alt="Home lab network topology diagram"
                                  loading="lazy"
                                  decoding="async"
                                  className="h-full w-full object-contain"
                                />
                              </div>
                            </div>
                          ) : (
                            <img
                              src={hobby.image}
                              alt={hobby.imageAlt}
                              loading="lazy"
                              decoding="async"
                              className="absolute inset-0 h-full w-full object-cover object-center"
                            />
                          )}
                        </div>

                        <div className="flex min-h-0 flex-col justify-between gap-4 p-4 sm:p-8">
                          <div>
                            <div className="flex items-center justify-between gap-3">
                              <span className="font-mono text-xs text-kumo-subtle">
                                0{index + 1} / 0{hobbies.length}
                              </span>
                              <Badge variant="outline">{hobby.badge}</Badge>
                            </div>

                            <h3 className="mt-4 text-2xl font-semibold text-kumo-strong">
                              {index === 0 && scrollProgress >= 0.28
                                ? "Home Lab Network Topology"
                                : hobby.title}
                            </h3>

                            <div className="mt-3">
                              <Text>
                                {index === 0 && scrollProgress >= 0.28
                                  ? "Internet feeds into a MikroTik router that splits traffic between my main workstation, Wi-Fi router, and a managed switch connecting the home server, DVR CCTV, and IP camera."
                                  : hobby.copy}
                              </Text>
                            </div>
                          </div>

                          <div className="flex items-center gap-2 text-xs text-kumo-subtle">
                            <span
                              className={`size-1.5 rounded-full ${
                                isActive ? "bg-kumo-brand" : "bg-kumo-fill"
                              }`}
                              aria-hidden="true"
                            />
                            {isActive ? "Active build" : "Next build"}
                          </div>
                        </div>
                      </div>
                    </LayerCard>
                  </article>
                );
              })}
            </div>

            <div
              className="mt-5 flex items-center justify-center gap-2"
              aria-hidden="true"
            >
              {hobbies.map((hobby, index) => (
                <span
                  key={hobby.title}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    index === active
                      ? "w-8 bg-kumo-brand"
                      : "w-2 bg-kumo-fill"
                  }`}
                />
              ))}
            </div>

          
          </div>
        </div>

      </div>
    </section>
  );
}
