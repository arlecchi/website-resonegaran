// The web address (URL) of each page, e.g. wisata-resonegaran.vercel.app/info_dan_sejarah
// You can rename these freely — every link and menu button uses this list.
// Use lowercase letters, numbers and "_" only.
// "profile" must stay "" (the home page) and "blogs" must stay "blogs" (stories live at /blogs/<story>).
// (Kept separate from common.ts so the server can read it when building the pages.)

import type { PageId } from "@/content/common"

export const SLUGS: Record<PageId, string> = {
  profile: "",
  places: "destinasi",
  map: "peta",
  tours: "tur",
  info: "info_dan_sejarah",
  blogs: "blogs",
  safety: "kesehatan_dan_keamanan",
}

export const pageHref = (page: PageId) => `/${SLUGS[page]}`
export const pageFromSlug = (slug: string) => (Object.keys(SLUGS) as PageId[]).find((p) => SLUGS[p] === slug)
