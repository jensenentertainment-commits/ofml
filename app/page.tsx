// app/page.tsx
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "OFML – Opplysningskontoret for Mellomledelse",
  description:
    "Veiledende og samlet informasjon om mellomledelse, rolleforståelse og rammevilkår i norske virksomheter.",
  openGraph: {
    title: "OFML – Opplysningskontoret for Mellomledelse",
    description:
      "Veiledende og samlet informasjon om mellomledelse, rolleforståelse og rammevilkår i norske virksomheter.",
    locale: "nb_NO",
    type: "website",
  },
};

const THEME = {
  ink: "#243B53",      // kald blågrå
  panel: "#F6F8FB",    // veldig lys blågrå
  line: "rgba(36,59,83,0.12)",
  accent: "#6B7C93",   // “system”
  ok: "#2F6F4E",       // dempet grønn
  okBg: "#EEF6F1",
};

function Chip({
  children,
  tone = "neutral",
}: {
  children: React.ReactNode;
  tone?: "neutral" | "ok";
}) {
  const style =
    tone === "ok"
      ? { color: THEME.ok, background: THEME.okBg, borderColor: `${THEME.ok}33` }
      : { color: THEME.ink, background: "white", borderColor: THEME.line };

  return (
    <span
      className="inline-flex items-center rounded-full border px-2.5 py-1 text-xs font-semibold"
      style={style}
    >
      {children}
    </span>
  );
}

function Panel({
  title,
  children,
  id,
}: {
  title: string;
  id?: string;
  children: React.ReactNode;
}) {
  return (
    <section
      id={id}
      className="rounded-2xl border bg-white p-6 shadow-sm"
      style={{ borderColor: THEME.line }}
    >
      <h2 className="text-sm font-semibold tracking-tight" style={{ color: THEME.ink }}>
        {title}
      </h2>
      <div className="mt-3 text-sm leading-7 text-black/75">{children}</div>
    </section>
  );
}

function NavLink({ href, children }: { href: string; children: string }) {
  return (
    <a
      href={href}
      className="block rounded-xl px-3 py-2 text-sm font-semibold text-black/70 hover:bg-white"
    >
      {children}
    </a>
  );
}

export default function Page() {
  return (
    <main className="min-h-screen" style={{ background: THEME.panel }}>
      {/* Top bar */}
      <header className="border-b bg-white" style={{ borderColor: THEME.line }}>
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-3">
            <div
              className="grid h-9 w-9 place-items-center rounded-xl border"
              style={{ borderColor: THEME.line, background: THEME.panel }}
            >
              <span className="text-xs font-bold tracking-tight" style={{ color: THEME.ink }}>
                OFML
              </span>
            </div>
            <div className="leading-tight">
              <div className="text-sm font-semibold tracking-tight" style={{ color: THEME.ink }}>
                Opplysningskontoret for Mellomledelse
              </div>
              <div className="text-xs" style={{ color: THEME.accent }}>
                Veiledende informasjon · Oppdatert ved behov
              </div>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Chip>Rolleforståelse</Chip>
            <Chip tone="ok">Foreløpig status</Chip>
          </div>
        </div>
      </header>

      {/* Layout */}
      <div className="mx-auto grid max-w-6xl gap-6 px-6 py-8 lg:grid-cols-4">
        {/* Left nav (systemfølelse) */}
        <aside
          className="h-fit rounded-2xl border bg-white p-4 shadow-sm"
          style={{ borderColor: THEME.line }}
        >
          <div className="px-3 pb-2 text-xs font-semibold" style={{ color: THEME.accent }}>
            Innhold
          </div>
          <nav className="space-y-1">
            <NavLink href="#oversikt">Oversikt</NavLink>
            <NavLink href="#rolle">Rolle og funksjon</NavLink>
            <NavLink href="#rammer">Rammevilkår</NavLink>
            <NavLink href="#typiske">Typiske situasjoner</NavLink>
            <NavLink href="#faq">Spørsmål</NavLink>
            <NavLink href="#dokumenter">Dokumenter</NavLink>
          </nav>

          <div className="mt-4 rounded-xl border p-3 text-xs" style={{ borderColor: THEME.line }}>
            <div className="font-semibold" style={{ color: THEME.ink }}>
              Status
            </div>
            <div className="mt-1 text-black/60 leading-5">
              Innhold vedlikeholdes ved behov og etter kapasitet.
            </div>
          </div>
        </aside>

        {/* Main content */}
        <div className="space-y-6 lg:col-span-3">
          <section
            id="oversikt"
            className="rounded-2xl border bg-white p-7 shadow-sm"
            style={{ borderColor: THEME.line }}
          >
            <div className="flex flex-wrap items-center gap-2">
              <Chip>OFML</Chip>
              <Chip>Linjeorganisering</Chip>
              <Chip>Koordinering</Chip>
              <Chip>Oppfølging</Chip>
            </div>

            <h1 className="mt-4 text-2xl font-semibold tracking-tight" style={{ color: THEME.ink }}>
              Mellomledelse som funksjon
            </h1>

            <p className="mt-3 max-w-3xl text-sm leading-7 text-black/75">
              OFML samler og tilgjengeliggjør overordnet informasjon om mellomledelse,
              herunder rolleforståelse, forventninger, ansvarslinjer og rammevilkår.
              Innhold er veiledende og tar utgangspunkt i generelle beskrivelser.
            </p>

            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <div className="rounded-xl border p-4" style={{ borderColor: THEME.line }}>
                <div className="text-xs font-semibold" style={{ color: THEME.accent }}>
                  Virkeområde
                </div>
                <div className="mt-1 text-sm text-black/75">Mellomledelse (generelt)</div>
              </div>
              <div className="rounded-xl border p-4" style={{ borderColor: THEME.line }}>
                <div className="text-xs font-semibold" style={{ color: THEME.accent }}>
                  Primærfunksjon
                </div>
                <div className="mt-1 text-sm text-black/75">Oversette, forankre, følge opp</div>
              </div>
              <div className="rounded-xl border p-4" style={{ borderColor: THEME.line }}>
                <div className="text-xs font-semibold" style={{ color: THEME.accent }}>
                  Nivå
                </div>
                <div className="mt-1 text-sm text-black/75">Mellom strategisk og operativt</div>
              </div>
            </div>
          </section>

          <Panel id="rolle" title="Rolle og funksjon">
            <p>
              Mellomledelse utøves i spenningsfeltet mellom strategiske føringer og operativ drift.
              Rollen innebærer typisk koordinering, oppfølging og videreformidling innenfor gitte rammer.
            </p>
            <p className="mt-3">
              Mandat og beslutningsmyndighet vil variere, og må ses i sammenheng med virksomhetens
              delegasjon, organisering og styringsmodell.
            </p>
          </Panel>

          <Panel id="rammer" title="Rammevilkår">
            <ul className="mt-1 list-disc space-y-1 pl-5">
              <li>Krysspress mellom nivåer og forventninger</li>
              <li>Rolleuklarhet mellom ansvar, mandat og myndighet</li>
              <li>Endringsarbeid og forankring over tid</li>
              <li>Kapasitetsutfordringer og prioritering</li>
            </ul>
            <div
              className="mt-4 rounded-xl border p-4 text-sm"
              style={{ borderColor: `${THEME.ok}33`, background: THEME.okBg }}
            >
              Merknad: Avklaringer gjennomføres i linjen. Presiseringer vurderes ved behov.
            </div>
          </Panel>

          <Panel id="typiske" title="Typiske situasjoner">
            <div className="grid gap-4 sm:grid-cols-2">
              {[
                ["“Dette er besluttet”", "Videreformidling med behov for lokal forankring."],
                ["“Dette må vi få til”", "Oppfølging uten nødvendigvis å ha ressurser til rådighet."],
                ["“Vi må være samkjørte”", "Koordinering på tvers av team og funksjoner."],
                ["“Send en status”", "Rapportering på fremdrift, risiko og avvik."],
              ].map(([t, d]) => (
                <div key={t} className="rounded-xl border bg-white p-5" style={{ borderColor: THEME.line }}>
                  <div className="text-xs font-semibold" style={{ color: THEME.accent }}>
                    Eksempel
                  </div>
                  <div className="mt-1 text-sm font-semibold" style={{ color: THEME.ink }}>
                    {t}
                  </div>
                  <div className="mt-2 text-sm leading-6 text-black/75">{d}</div>
                </div>
              ))}
            </div>
          </Panel>

          <Panel id="faq" title="Ofte stilte spørsmål">
            <div className="space-y-3">
              <details className="rounded-xl border bg-white p-4" style={{ borderColor: THEME.line }}>
                <summary className="cursor-pointer list-none text-sm font-semibold" style={{ color: THEME.ink }}>
                  Har mellomledelse beslutningsmyndighet?
                </summary>
                <p className="mt-2 text-sm leading-6 text-black/75">
                  Beslutningsmyndighet vil variere, og avhenger av delegasjon og etablerte fullmakter.
                </p>
              </details>

              <details className="rounded-xl border bg-white p-4" style={{ borderColor: THEME.line }}>
                <summary className="cursor-pointer list-none text-sm font-semibold" style={{ color: THEME.ink }}>
                  Hvem har ansvar?
                </summary>
                <p className="mt-2 text-sm leading-6 text-black/75">
                  Ansvarsforhold avklares i linjen og må ses i sammenheng med virksomhetens styringsmodell.
                </p>
              </details>

              <details className="rounded-xl border bg-white p-4" style={{ borderColor: THEME.line }}>
                <summary className="cursor-pointer list-none text-sm font-semibold" style={{ color: THEME.ink }}>
                  Har dere kontaktinformasjon?
                </summary>
                <p className="mt-2 text-sm leading-6 text-black/75">
                  Kontaktkanaler vurderes etablert når behovet er tilstrekkelig dokumentert.
                </p>
              </details>
            </div>
          </Panel>

          <Panel id="dokumenter" title="Dokumenter og publikasjoner">
            <ul className="space-y-2">
              <li className="rounded-xl border bg-white p-4" style={{ borderColor: THEME.line }}>
                <div className="text-xs font-semibold" style={{ color: THEME.accent }}>
                  Notat 01/OFML
                </div>
                <div className="mt-1 text-sm text-black/75">
                  Begrepsavklaringer og avgrensninger (under utarbeidelse)
                </div>
              </li>
              <li className="rounded-xl border bg-white p-4" style={{ borderColor: THEME.line }}>
                <div className="text-xs font-semibold" style={{ color: THEME.accent }}>
                  Notat 02/OFML
                </div>
                <div className="mt-1 text-sm text-black/75">
                  Oversikt over typiske rolleforventninger (foreløpig status)
                </div>
              </li>

              {/* Én død lenke, ferdig */}
              <li className="rounded-xl border bg-white p-4" style={{ borderColor: THEME.line }}>
                <div className="text-xs font-semibold" style={{ color: THEME.accent }}>
                  Notat 03/OFML
                </div>
                <div className="mt-1 text-sm text-black/75">
                  Veileder for håndtering av ansvar uten mandat
                </div>
                <a
                  href="/notat-03"
                  className="mt-2 inline-block text-xs font-semibold underline underline-offset-4"
                  style={{ color: THEME.ink }}
                >
                  Åpne dokument
                </a>
              </li>
            </ul>

            <p className="mt-3 text-xs text-black/55">
              Dokumenter publiseres ved behov og etter kapasitet.
            </p>
          </Panel>

          <footer className="border-t pt-6 text-xs text-black/55" style={{ borderColor: THEME.line }}>
            <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
              <p>© {new Date().getFullYear()} Opplysningskontoret for Mellomledelse (OFML)</p>
              <p>Utarbeidet i et nøkternt og veiledende format.</p>
            </div>
          </footer>
        </div>
      </div>
    </main>
  );
}
