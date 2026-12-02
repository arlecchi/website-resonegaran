"use client"

import { ArrowUpRight, House, MapPin, Navigation } from "lucide-react"
import { mapLinks, usePlaces, VILLAGE } from "@/lib/places"
import { useContent } from "@/lib/i18n"
import { mapContent } from "@/content/map"

type Props = {
  selected: string | null // slug of the highlighted place, or null for "whole village"
  onSelect: (slug: string | null) => void // tells the parent (components/site-page.tsx) to change the selection
}

export function VillageMap({ selected, onSelect }: Props) {
  const t = useContent(mapContent) // text for this page → edit in content/map.ts
  const places = usePlaces()

  // Work out what the map should centre on.
  const place = places.find((p) => p.slug === selected)
  const target = place ?? VILLAGE

  // Zoom in closer (17) on a single place, further out (15) for the whole village.
  const { embed: embedSrc, directions: directionsUrl, open: openUrl } = mapLinks(target.lat, target.lng, place ? 17 : 15, place?.mapQuery)

  return (
    <>
      <figure className="route-map-poster">
        <img src="/images/resonegaran-route-map.png" alt="Illustrated route map of Kampung Wisata Resonegaran, with four neighborhood destinations" />
      </figure>
      <div className="map-layout">
      <div className="map-embed">
        {/* Changing `src` makes the iframe reload at the new spot. */}
        <iframe
          src={embedSrc}
          title={`${t.mapOf} ${place?.name ?? VILLAGE.name}`}
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          allowFullScreen
        />
      </div>

      <aside className="map-aside">
        <span className="eyebrow">{t.listTitle}</span>

        <ol className="map-list">
          <li>
            <button className={selected === null ? "active" : ""} onClick={() => onSelect(null)}>
              <span><House size={13} strokeWidth={2.25} aria-hidden="true" /></span>
              <b>{t.villageName}</b>
              <small>{t.overview}</small>
            </button>
          </li>
          {places.map((p, i) => (
            <li key={p.slug}>
              <button className={p.slug === selected ? "active" : ""} onClick={() => onSelect(p.slug)}>
                <span>{i + 1}</span>
                <b>{p.name}</b>
                <small>{p.type}</small>
              </button>
            </li>
          ))}
        </ol>

        <div className="map-stat">
          <MapPin size={16} />
          <span>
            <b>{place?.name ?? VILLAGE.name}</b>
            <small>{place ? `${place.type} · ${place.time}` : VILLAGE.area}</small>
          </span>
        </div>

        <a className="button dark-button full-button" href={directionsUrl} target="_blank" rel="noopener noreferrer">
          {t.directions} <Navigation size={16} />
        </a>
        <a className="under-link" href={openUrl} target="_blank" rel="noopener noreferrer">
          {t.openInMaps} <ArrowUpRight size={15} />
        </a>
        <small className="map-note">{t.note}</small>
      </aside>
      </div>
    </>
  )
}
