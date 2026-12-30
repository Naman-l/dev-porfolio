import Experience from "@/components/Experience";
import { JsonLd, homeJsonLd } from "@/components/JsonLd";
import { getPosts } from "@/lib/blog";

export default function Home() {
  return (
    <>
      <JsonLd data={homeJsonLd()} />
      <Experience posts={getPosts().slice(0, 3)} />
    </>
  );
}
