import type { APIRoute } from "astro";
import { getCollection, type CollectionEntry } from "astro:content";
import { generateOgImageForPost } from "@utils/generateOgImages";

export async function getStaticPaths() {
  const posts = await getCollection("ideas", ({ data }) => !data.draft);

  return posts.map(post => ({
    params: { slug: post.slug },
    props: { post },
  }));
}

export const GET: APIRoute = async ({ props }) =>
  new Response(
    await generateOgImageForPost(props.post as CollectionEntry<"ideas">),
    {
      headers: { "Content-Type": "image/png" },
    }
  );
