import { ImageResponse } from "next/og";
import { projects, site } from "@/content/site";
import { getPost, getPosts } from "@/lib/blog";
import { formatDate } from "@/lib/types";

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_CONTENT_TYPE = "image/png" as const;

const FONT_FAMILY =
  "system-ui, -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif";

const HOME_TAGS = [
  { label: "AI & Systems", color: "#2F7BFF" },
  { label: "Product", color: "#FF5FA2" },
  { label: "Infra", color: "#0D9488" },
  { label: "Design & UX", color: "#8E6BFF" },
  { label: "Growth", color: "#D97706" },
];

const POST_ACCENTS: Record<string, { color: string; label: string }> = {
  "building-tandem": { color: "#4C8DFF", label: "Case Study" },
  "frontend-to-product": { color: "#2ED3A6", label: "Essay" },
  "why-a-signpost": { color: "#FF5236", label: "Craft" },
};

const FALLBACK_ACCENTS = ["#4C8DFF", "#2ED3A6", "#FF5236", "#FF7AB6"];

function getPostAccent(slug: string) {
  if (POST_ACCENTS[slug]) return POST_ACCENTS[slug];
  let hash = 0;
  for (let i = 0; i < slug.length; i++) {
    hash = (hash * 31 + slug.charCodeAt(i)) | 0;
  }
  return {
    color: FALLBACK_ACCENTS[Math.abs(hash) % FALLBACK_ACCENTS.length],
    label: "Note",
  };
}

function getHost() {
  return site.url.replace(/^https?:\/\//, "");
}

function Frame({
  subtitle,
  badge,
  accentColor = "#FF5236",
  footerLeft,
  footerRight,
  children,
}: {
  subtitle: string;
  badge: string;
  accentColor?: string;
  footerLeft: React.ReactNode;
  footerRight: string;
  children: React.ReactNode;
}) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "58px 72px",
        backgroundColor: "#F5F6FA",
        backgroundImage:
          "radial-gradient(rgba(20, 32, 74, 0.12) 1.5px, transparent 1.5px)",
        backgroundSize: "28px 28px",
        color: "#14204A",
        fontFamily: FONT_FAMILY,
        position: "relative",
      }}
    >
      {/* Top accent strip */}
      <div
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          right: 0,
          height: "8px",
          backgroundColor: accentColor,
          display: "flex",
        }}
      />

      {/* Top bar: N medallion + badge */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "18px" }}>
          <div
            style={{
              width: "64px",
              height: "64px",
              borderRadius: "9999px",
              backgroundColor: "#FFFFFF",
              border: `6px solid ${accentColor}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "32px",
              fontWeight: 800,
              color: "#14204A",
              boxShadow: "0 10px 26px -10px rgba(20, 32, 74, 0.22)",
            }}
          >
            N
          </div>
          <div style={{ display: "flex", flexDirection: "column" }}>
            <span
              style={{
                fontSize: "24px",
                fontWeight: 700,
                letterSpacing: "-0.02em",
              }}
            >
              {site.fullName}
            </span>
            <span style={{ fontSize: "18px", color: "#55607A" }}>
              {subtitle}
            </span>
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            padding: "10px 20px",
            borderRadius: "9999px",
            backgroundColor: "#FFFFFF",
            border: "1.5px solid #D9DFEE",
            fontSize: "17px",
            fontWeight: 600,
            color: "#14204A",
          }}
        >
          <span
            style={{
              width: "9px",
              height: "9px",
              borderRadius: "9999px",
              backgroundColor: accentColor,
            }}
          />
          <span>{badge}</span>
        </div>
      </div>

      {/* Main content */}
      <div style={{ display: "flex", flexDirection: "column" }}>{children}</div>

      {/* Bottom bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "24px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "12px" }}>
          {footerLeft}
        </div>
        <span
          style={{
            fontSize: "18px",
            fontWeight: 600,
            color: "#55607A",
            flexShrink: 0,
          }}
        >
          {footerRight}
        </span>
      </div>
    </div>
  );
}

export function renderHomeOg() {
  return new ImageResponse(
    (
      <Frame
        subtitle={`Building Tandem at Joveo · ${site.city}`}
        badge="High agency first"
        accentColor="#FF5236"
        footerRight={getHost()}
        footerLeft={
          <>
            {HOME_TAGS.map((tag) => (
              <div
                key={tag.label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "10px 18px",
                  borderRadius: "14px",
                  backgroundColor: "#FFFFFF",
                  border: `2px solid ${tag.color}55`,
                  boxShadow: `0 4px 0 ${tag.color}26`,
                  fontSize: "17px",
                  fontWeight: 600,
                  color: "#14204A",
                }}
              >
                <span
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "9999px",
                    backgroundColor: tag.color,
                    marginRight: "10px",
                  }}
                />
                {tag.label}
              </div>
            ))}
          </>
        }
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "14px",
            maxWidth: "960px",
          }}
        >
          <div
            style={{
              fontSize: "62px",
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.035em",
              color: "#14204A",
            }}
          >
            {site.headline}
          </div>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "baseline",
              gap: "8px",
              fontSize: "32px",
              fontWeight: 500,
              lineHeight: 1.25,
              letterSpacing: "-0.02em",
              color: "#7C87A1",
            }}
          >
            <span>My work sits between</span>
            <span style={{ color: "#14204A", fontWeight: 600 }}>Product,</span>
            <span style={{ color: "#14204A", fontWeight: 600 }}>
              Engineering
            </span>
            <span>and</span>
            <span style={{ color: "#14204A", fontWeight: 600 }}>Design.</span>
          </div>
        </div>
      </Frame>
    ),
    { ...OG_SIZE },
  );
}

export function renderProjectsOg() {
  const featured = projects.slice(0, 3);
  return new ImageResponse(
    (
      <Frame
        subtitle="Selected Work · 0→1 Shipped Products"
        badge={`${projects.length} Featured Builds`}
        accentColor="#4C8DFF"
        footerRight={`${getHost()}/projects`}
        footerLeft={
          <span style={{ fontSize: "18px", fontWeight: 600, color: "#55607A" }}>
            AI & Systems · 0→1 Product · Full-Stack Infra
          </span>
        }
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "26px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div
              style={{
                fontSize: "56px",
                fontWeight: 700,
                lineHeight: 1.05,
                letterSpacing: "-0.035em",
                color: "#14204A",
              }}
            >
              Projects &amp; Shipped Work
            </div>
            <div
              style={{
                fontSize: "24px",
                lineHeight: 1.35,
                color: "#55607A",
                maxWidth: "820px",
              }}
            >
              AI-native software built from 0→1 across agent systems, product UX,
              and full-stack infra.
            </div>
          </div>

          <div style={{ display: "flex", gap: "16px" }}>
            {featured.map((project) => (
              <div
                key={project.name}
                style={{
                  flex: 1,
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  padding: "20px 22px",
                  borderRadius: "20px",
                  backgroundColor: "#FFFFFF",
                  border: `2px solid ${project.color}4D`,
                  boxShadow: `0 6px 0 ${project.color}22`,
                  minHeight: "152px",
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "10px",
                    }}
                  >
                    <span
                      style={{
                        width: "12px",
                        height: "12px",
                        borderRadius: "9999px",
                        backgroundColor: project.color,
                      }}
                    />
                    <span
                      style={{
                        fontSize: "21px",
                        fontWeight: 700,
                        color: "#14204A",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {project.name}
                    </span>
                  </div>
                  {project.year ? (
                    <span
                      style={{
                        fontSize: "15px",
                        fontWeight: 600,
                        color: "#7C87A1",
                      }}
                    >
                      {project.year}
                    </span>
                  ) : null}
                </div>

                <div
                  style={{
                    fontSize: "16px",
                    lineHeight: 1.4,
                    color: "#55607A",
                    marginTop: "12px",
                  }}
                >
                  {project.tagline}
                </div>
              </div>
            ))}
          </div>
        </div>
      </Frame>
    ),
    { ...OG_SIZE },
  );
}

export function renderBlogIndexOg() {
  const posts = getPosts();
  const latest = posts.slice(0, 3);

  return new ImageResponse(
    (
      <Frame
        subtitle="Writing · AI Products, Agents & Engineering"
        badge={`${posts.length} Published Notes`}
        accentColor="#2ED3A6"
        footerRight={`${getHost()}/blog`}
        footerLeft={
          <span style={{ fontSize: "18px", fontWeight: 600, color: "#55607A" }}>
            @the_growing_up · RSS available
          </span>
        }
      >
        <div style={{ display: "flex", flexDirection: "column", gap: "24px" }}>
          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            <div
              style={{
                fontSize: "58px",
                fontWeight: 700,
                lineHeight: 1.04,
                letterSpacing: "-0.035em",
                color: "#14204A",
              }}
            >
              {site.blog.title}
            </div>
            <div
              style={{
                fontSize: "24px",
                lineHeight: 1.35,
                color: "#55607A",
                maxWidth: "820px",
              }}
            >
              {site.blog.intro}
            </div>
          </div>

          <div style={{ display: "flex", flexDirection: "column", gap: "10px" }}>
            {latest.map((post) => {
              const accent = getPostAccent(post.slug);
              return (
                <div
                  key={post.slug}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "14px 20px",
                    borderRadius: "16px",
                    backgroundColor: "#FFFFFF",
                    border: "1.5px solid #D9DFEE",
                  }}
                >
                  <div
                    style={{
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                    }}
                  >
                    <span
                      style={{
                        width: "10px",
                        height: "10px",
                        borderRadius: "9999px",
                        backgroundColor: accent.color,
                      }}
                    />
                    <span
                      style={{
                        fontSize: "21px",
                        fontWeight: 700,
                        color: "#14204A",
                        letterSpacing: "-0.02em",
                      }}
                    >
                      {post.title}
                    </span>
                  </div>
                  <span
                    style={{
                      fontSize: "16px",
                      fontWeight: 600,
                      color: "#7C87A1",
                      flexShrink: 0,
                    }}
                  >
                    {formatDate(post.date)} · {post.minutes} min
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </Frame>
    ),
    { ...OG_SIZE },
  );
}

export function renderBlogPostOg(slug: string) {
  const post = getPost(slug);
  if (!post) return renderBlogIndexOg();

  const accent = getPostAccent(post.meta.slug);
  const titleSize = post.meta.title.length > 42 ? "50px" : "58px";

  return new ImageResponse(
    (
      <Frame
        subtitle={`Notes · ${accent.label}`}
        badge={`${formatDate(post.meta.date)} · ${post.meta.minutes} min read`}
        accentColor={accent.color}
        footerRight={`${getHost()}/blog/${post.meta.slug}`}
        footerLeft={
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "10px",
              padding: "9px 18px",
              borderRadius: "14px",
              backgroundColor: "#FFFFFF",
              border: `2px solid ${accent.color}55`,
              boxShadow: `0 4px 0 ${accent.color}26`,
              fontSize: "17px",
              fontWeight: 600,
              color: "#14204A",
            }}
          >
            <span
              style={{
                width: "9px",
                height: "9px",
                borderRadius: "9999px",
                backgroundColor: accent.color,
              }}
            />
            <span>Written by {site.fullName}</span>
          </div>
        }
      >
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "20px",
            maxWidth: "980px",
          }}
        >
          <div
            style={{
              fontSize: titleSize,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.035em",
              color: "#14204A",
            }}
          >
            {post.meta.title}
          </div>
          <div
            style={{
              fontSize: "27px",
              lineHeight: 1.4,
              color: "#55607A",
              maxWidth: "900px",
            }}
          >
            {post.meta.summary}
          </div>
        </div>
      </Frame>
    ),
    { ...OG_SIZE },
  );
}
