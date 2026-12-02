import { notFound } from "next/navigation"
import { SitePage } from "@/components/site-page"
import { pageFromSlug, SLUGS } from "@/content/slugs"
import type { PageId } from "@/content/common"

// One address per page, e.g. /info_dan_sejarah. The list of addresses lives in content/slugs.ts.
// "profile" is the home page (app/page.tsx) and "blogs" has its own folder (app/blogs), so both are skipped here.
const SKIP: PageId[] = ["profile", "blogs"]
export const dynamicParams = false

export function generateStaticParams() {
  return (Object.keys(SLUGS) as PageId[]).filter((p) => !SKIP.includes(p)).map((p) => ({ section: SLUGS[p] }))
}

export default async function SectionPage({ params }: { params: Promise<{ section: string }> }) {
  const { section } = await params
  const page = pageFromSlug(section)
  if (!page || SKIP.includes(page)) notFound()
  return <SitePage active={page}/>
}
