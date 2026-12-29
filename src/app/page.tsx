import Experience from "@/components/Experience";
import { getPosts } from "@/lib/blog";

export default function Home() {
  return <Experience posts={getPosts().slice(0, 3)} />;
}
