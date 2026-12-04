"use client"

// Page 07 — Health & Safety. Text and data live in content/safety.ts.
// One scrolling page, in this order:
//   quick actions → emergency banner → map → healthcare directory → visitor guidance → heat safety → instagram → sources
// Built from shadcn/ui pieces (components/ui/*). Full facility details open in a dialog.

import { useState } from "react"
import {
  AlertTriangle, Ambulance, ArrowDown, ArrowUpRight, BriefcaseMedical, Clock3, Flame, HeartPulse, Hospital, Info,
  LifeBuoy, MapPin, Map as MapIcon, MessageCircle, Navigation, Phone, PhoneCall, Pill, ShieldAlert, ShieldCheck,
  Siren, Stethoscope, Sun,
} from "lucide-react"
import {
  facilities, hotlines, HSE_MAP, INSTAGRAM_POSTS, INSTAGRAM_PROFILE, LAST_REVIEWED, localServices, safety, sourceLinks,
  type ContactKind, type FacilityCategory, type FacilityId, type HotlineId,
} from "@/content/safety"
import { useContent, useLanguage } from "@/lib/i18n"
import { mapLinks } from "@/lib/places"
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion"
import { Badge } from "@/components/ui/badge"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs"

/**
 * How visitors pick a category in the healthcare directory:
 *   "tabs"     — a row of underlined tabs with icons
 *   "dropdown" — a single dropdown list
 */
const DIRECTORY_PICKER: "tabs" | "dropdown" = "tabs"

const CATEGORIES: FacilityCategory[] = ["hospital", "puskesmas", "clinic", "pharmacy"]
const CATEGORY_ICONS: Record<FacilityCategory, typeof Phone> = { hospital: Hospital, puskesmas: Stethoscope, clinic: BriefcaseMedical, pharmacy: Pill }
const HOTLINE_ICONS: Record<HotlineId, typeof Phone> = { general: Siren, medical: HeartPulse, ambulance: Ambulance, police: ShieldAlert, fire: Flame, sar: LifeBuoy }
const PRIMARY_HOTLINES: HotlineId[] = ["medical", "general"]

const isWhatsApp = (kind?: ContactKind) => !!kind?.endsWith("Wa")

/** "(0274) 514014" → "tel:+62274514014", "112" → "tel:112", WhatsApp kinds → "https://wa.me/62…". */
function contactHref(number: string, kind?: ContactKind) {
  const digits = number.replace(/\D/g, "")
  if (digits.length <= 4) return `tel:${digits}` // short emergency codes
  const intl = digits.startsWith("0") ? `62${digits.slice(1)}` : digits
  return isWhatsApp(kind) ? `https://wa.me/${intl}` : `tel:+${intl}`
}

/** Props that make a shadcn Button render as a link (tel:, wa.me or an external page). */
function linkProps(href: string) {
  const external = href.startsWith("http")
  return { nativeButton: false, render: <a href={href} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})} /> }
}

const scrollTo = (id: string) => document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" })

/** Section heading in the same style as the home page: a kicker line, then a serif title. */
function SectionHead({ eyebrow, number, title, children }: { eyebrow: string; number: string; title: string; children?: React.ReactNode }) {
  return (
    <header className="hs-head">
      <div className="section-kicker">{eyebrow}<span>{number}</span></div>
      <div className="hs-head-row">
        <h2>{title}</h2>
        {children}
      </div>
    </header>
  )
}

export function HealthSafety() {
  const t = useContent(safety)
  const { lang } = useLanguage()
  const [category, setCategory] = useState<FacilityCategory>("hospital")
  const [openId, setOpenId] = useState<FacilityId | null>(null)

  const shown = facilities.filter((f) => f.category === category)
  const otherHotlines = hotlines.filter((h) => !PRIMARY_HOTLINES.includes(h.id))
  const medical = hotlines.find((h) => h.id === "medical")
  const reviewed = new Date(LAST_REVIEWED).toLocaleDateString(lang === "id" ? "id-ID" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" })

  const openDirectory = (cat: FacilityCategory) => { setCategory(cat); scrollTo("hs-directory") }
  const quickActions = [
    { key: "map", Icon: MapIcon, onClick: () => scrollTo("hs-map") },
    { key: "hospital", Icon: Hospital, onClick: () => openDirectory("hospital") },
    { key: "pharmacy", Icon: Pill, onClick: () => openDirectory("pharmacy") },
    { key: "guidance", Icon: ShieldCheck, onClick: () => scrollTo("hs-guidance") },
  ] as const

  return (
    <div className="hs">
      {/* ── Quick actions ──────────────────────────────────────────── */}
      <nav className="hs-quick" aria-label={t.quickLabel}>
        {quickActions.map(({ key, Icon, onClick }) => (
          <button key={key} type="button" onClick={onClick}>
            <span className="hs-quick-icon"><Icon /></span>
            <span className="min-w-0 flex-1">
              <b>{t.quick[key].title}</b>
              <small>{t.quick[key].text}</small>
            </span>
            <ArrowDown className="hs-quick-arrow" />
          </button>
        ))}
      </nav>

      {/* ── Emergency banner ───────────────────────────────────────── */}
      <aside className="hs-help" aria-label={t.helpEyebrow}>
        <div className="hs-help-main">
          <div>
            <span className="eyebrow">{t.helpEyebrow}</span>
            <h3>{t.helpTitle}</h3>
            <p>{t.helpText}</p>
          </div>
          <div className="hs-help-actions">
            <a className="button cream" href="tel:119"><PhoneCall size={16} /> {t.callMedical}</a>
            <a className="hs-help-ghost" href="tel:112"><Phone size={15} /> {t.callGeneral}</a>
          </div>
        </div>

        <div className="hs-help-more">
          <span className="hs-help-label">{t.moreNumbers}</span>
          <ul className="hs-chips">
            {otherHotlines.map((h) => {
              const Icon = HOTLINE_ICONS[h.id]
              return (
                <li key={h.id}>
                  <a href={contactHref(h.number)} title={t.hotlines[h.id].desc}><Icon /> <b>{h.number}</b> {t.hotlines[h.id].name}</a>
                </li>
              )
            })}
            {medical?.alt && (
              <li><a href={contactHref(medical.alt)}><HeartPulse /> <b>{medical.alt}</b> PSC 119 YES</a></li>
            )}
          </ul>
          <details className="hs-local">
            <summary>{t.localTitle}</summary>
            <ul>
              {localServices.map((s) => (
                <li key={s.id}>
                  <span className="min-w-0">
                    <b>{s.name}</b>
                    <small>{t.localServices[s.id]}</small>
                  </span>
                  <a href={contactHref(s.number)}><Phone /> {s.number}</a>
                </li>
              ))}
            </ul>
          </details>
        </div>
      </aside>

      {/* ── Map ────────────────────────────────────────────────────── */}
      <section id="hs-map" className="hs-section">
        <SectionHead eyebrow={t.mapEyebrow} number="01" title={t.mapTitle}>
          <Button variant="outline" className="w-fit rounded-full" {...linkProps(HSE_MAP.open)}>
            {t.mapOpen} <ArrowUpRight />
          </Button>
        </SectionHead>
        <p className="hs-intro">{t.mapIntro}</p>
        <div className="hs-map">
          <iframe src={HSE_MAP.embed} title={t.mapIframeTitle} loading="lazy" referrerPolicy="no-referrer-when-downgrade" allowFullScreen />
        </div>
      </section>

      {/* ── Healthcare directory ───────────────────────────────────── */}
      <section id="hs-directory" className="hs-section">
        <SectionHead eyebrow={t.directoryEyebrow} number="02" title={t.directoryTitle}>
          {DIRECTORY_PICKER === "dropdown" && (
            <div className="hs-picker">
              <span>{t.directoryPick}</span>
              <Select
                value={category}
                onValueChange={(v) => { if (v) setCategory(v as FacilityCategory) }}
                items={CATEGORIES.map((c) => ({ value: c, label: t.categories[c] }))}
              >
                <SelectTrigger className="hs-select" aria-label={t.directoryPick}><SelectValue /></SelectTrigger>
                <SelectContent alignItemWithTrigger={false}>
                  {CATEGORIES.map((c) => {
                    const Icon = CATEGORY_ICONS[c]
                    return <SelectItem key={c} value={c}><Icon className="text-coral" /> {t.categories[c]}</SelectItem>
                  })}
                </SelectContent>
              </Select>
            </div>
          )}
        </SectionHead>
        <p className="hs-intro">{t.directoryIntro}</p>

        {DIRECTORY_PICKER === "tabs" && (
          <Tabs value={category} onValueChange={(v) => setCategory(v as FacilityCategory)} className="mt-6">
            <TabsList variant="line" className="hs-tablist">
              {CATEGORIES.map((c) => {
                const Icon = CATEGORY_ICONS[c]
                return <TabsTrigger key={c} value={c}><Icon /> {t.categories[c]}</TabsTrigger>
              })}
            </TabsList>
          </Tabs>
        )}

        <div className="mt-6 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {shown.map((f) => {
            const text = t.facilityText[f.id]
            const main = f.contacts.find((c) => c.kind === "emergency") ?? f.contacts[0]
            return (
              <Card key={f.id} className="hs-card">
                <CardHeader className="gap-3">
                  <span className="hs-area"><MapPin /> {text.area}</span>
                  <CardTitle className="hs-card-title">{f.name}</CardTitle>
                </CardHeader>
                <CardContent className="flex-1">
                  <p className="hs-summary">
                    <Clock3 /> {text.summary}
                    {f.confirmHours && <Badge variant="outline" className="ml-1">{t.confirmTag}</Badge>}
                  </p>
                </CardContent>
                <CardFooter className="gap-2 border-t-0 bg-transparent pb-(--card-spacing)">
                  {main ? (
                    <Button size="lg" className="flex-1 rounded-full" {...linkProps(contactHref(main.number, main.kind))}>
                      {isWhatsApp(main.kind) ? <MessageCircle /> : <Phone />}
                      {main.kind === "emergency" ? t.callEmergency : isWhatsApp(main.kind) ? t.chat : t.call}
                    </Button>
                  ) : (
                    <Button size="lg" variant="secondary" className="flex-1 rounded-full" {...linkProps(mapLinks(0, 0, 15, `${f.name}, ${f.address}`).directions)}>
                      <Navigation /> {t.directions}
                    </Button>
                  )}
                  <Button size="lg" variant="outline" className="flex-1 rounded-full" onClick={() => setOpenId(f.id)}>
                    {t.details}
                  </Button>
                </CardFooter>
              </Card>
            )
          })}
        </div>
      </section>

      {/* ── Visitor guidance ───────────────────────────────────────── */}
      <section id="hs-guidance" className="hs-section">
        <SectionHead eyebrow={t.guidanceEyebrow} number="03" title={t.guidanceTitle} />
        <ol className="hs-steps">
          {t.tips.map((tip, i) => (
            <li key={tip.title}>
              <span className="hs-step">0{i + 1}</span>
              <h3>{tip.title}</h3>
              <p>{tip.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* ── Heat safety ────────────────────────────────────────────── */}
      <section className="hs-section">
        <div className="hs-heat">
          <div>
            <span className="eyebrow flex items-center gap-2"><Sun className="size-4 text-coral" /> {t.heatEyebrow}</span>
            <h3>{t.heatTitle}</h3>
            <p>{t.heatText}</p>
          </div>
          <div className="flex flex-col gap-4">
            <div>
              <p className="mb-2 text-xs font-semibold text-primary">{t.heatSignsLabel}</p>
              <div className="flex flex-wrap gap-1.5">
                {t.heatSigns.map((s) => <Badge key={s} variant="outline" className="h-7 bg-card px-3">{s}</Badge>)}
              </div>
            </div>
            <p className="hs-alert"><AlertTriangle /> {t.heatDanger}</p>
          </div>
        </div>
      </section>

      {/* ── Instagram posts ────────────────────────────────────────── */}
      <section id="hs-instagram" className="hs-section">
        <SectionHead eyebrow={t.instagramEyebrow} number="04" title={t.instagramTitle}>
          <Button variant="outline" className="w-fit rounded-full" {...linkProps(INSTAGRAM_PROFILE)}>
            {t.instagramOpen} <ArrowUpRight />
          </Button>
        </SectionHead>
        <p className="hs-intro">{t.instagramIntro}</p>
        <div className="hs-insta">
          {INSTAGRAM_POSTS.map((code, i) => (
            <iframe
              key={code}
              src={`https://www.instagram.com/p/${code}/embed/captioned/`}
              title={`${t.instagramPost} ${i + 1}`}
              loading="lazy"
              allowFullScreen
            />
          ))}
        </div>
      </section>

      {/* ── Footer: sources & updates ─────────────────────────────── */}
      <footer className="hs-footer">
        <Accordion>
          <AccordionItem value="sources">
            <AccordionTrigger className="hs-acc-trigger">
              <span className="flex flex-wrap items-baseline gap-x-3">
                {t.sourcesTitle}
                <small className="text-xs font-normal text-muted-foreground">{t.sourcesLastReviewed}: {reviewed}</small>
              </span>
            </AccordionTrigger>
            <AccordionContent className="hs-acc-body">
              <p>{t.sourcesText}</p>
              <ul className="hs-source-list">
                {sourceLinks.map((s) => (
                  <li key={s.url}><a href={s.url} target="_blank" rel="noopener noreferrer">{s.label} <ArrowUpRight /></a></li>
                ))}
              </ul>
            </AccordionContent>
          </AccordionItem>
        </Accordion>
        <p className="hs-notice"><Info /> {t.notice}</p>
      </footer>

      <FacilityDialog id={openId} onClose={() => setOpenId(null)} />
    </div>
  )
}

/** Full details for one facility: hours, every labelled number, notes, address and sources. */
function FacilityDialog({ id, onClose }: { id: FacilityId | null; onClose: () => void }) {
  const t = useContent(safety)
  const f = facilities.find((x) => x.id === id)
  const text = f && t.facilityText[f.id]

  return (
    <Dialog open={!!f} onOpenChange={(open) => { if (!open) onClose() }}>
      <DialogContent className="hs-dialog">
        {f && text && <>
          <DialogHeader className="gap-3 pr-8">
            <Badge variant="secondary">{t.categories[f.category]}</Badge>
            <DialogTitle className="hs-dialog-title">{f.name}</DialogTitle>
            <DialogDescription>{text.desc}</DialogDescription>
          </DialogHeader>

          <section className="hs-dialog-section">
            <h4><Clock3 /> {t.hoursLabel} {f.confirmHours && <Badge variant="outline">{t.confirmTag}</Badge>}</h4>
            <ul className="hs-hours">{text.hours.map((h) => <li key={h}>{h}</li>)}</ul>
          </section>

          <section className="hs-dialog-section">
            <h4><Phone /> {t.contactLabel}</h4>
            {f.contacts.length > 0 ? (
              <ul className="hs-contacts">
                {f.contacts.map((c) => (
                  <li key={c.number}>
                    <span className={c.kind === "emergency" ? "font-semibold text-primary" : undefined}>{t.contactLabels[c.kind]}</span>
                    <Button size="sm" variant={c.kind === "emergency" ? "default" : "outline"} className="rounded-full" {...linkProps(contactHref(c.number, c.kind))}>
                      {isWhatsApp(c.kind) ? <MessageCircle /> : <Phone />} {c.number}
                    </Button>
                  </li>
                ))}
              </ul>
            ) : (
              <p className="text-muted-foreground italic">{t.noContact}</p>
            )}
          </section>

          {text.note && <p className="hs-note"><Info /> {text.note}</p>}

          <section className="hs-dialog-section">
            <h4><MapPin /> {t.addressLabel}</h4>
            <p className="text-muted-foreground">{f.address}</p>
          </section>

          <div className="flex flex-wrap items-center gap-x-4 gap-y-2 border-t pt-4">
            <Button className="rounded-full" {...linkProps(mapLinks(0, 0, 15, `${f.name}, ${f.address}`).directions)}>
              <Navigation /> {t.directions}
            </Button>
            {f.sources.map((url, i) => (
              <a key={url} className="hs-source" href={url} target="_blank" rel="noopener noreferrer">
                {t.sourceLink}{f.sources.length > 1 ? ` ${i + 1}` : ""} <ArrowUpRight />
              </a>
            ))}
          </div>
        </>}
      </DialogContent>
    </Dialog>
  )
}
