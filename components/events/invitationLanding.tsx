import type { Metadata } from "next";
import Link from "next/link";
import AppStoreBtn from "../navigation/appStoreBtn";
import PlayStoreBtn from "../navigation/playStoreBtn";

export const invitationMetadata: Metadata = {
  title: "You're invited | FaveIT",
  robots: { index: false, follow: false },
  referrer: "no-referrer",
  alternates: { canonical: null },
};

export default async function InvitationLanding({ token, kind, language }: {
  token: string; kind: "invite" | "share"; language: string;
}) {
  const ro = language === "ro";
  const valid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(token);
  let event: { name: string; event_date: string } | null = null;
  let unavailable = !valid;
  const api = process.env.SUPABASE_URL;
  const key = process.env.SUPABASE_ANON_KEY;
  if (valid && api && key) {
    try {
      const response = await fetch(`${api.replace(/\/$/, "")}/rest/v1/rpc/preview_event_link`, {
        method: "POST", cache: "no-store",
        headers: { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
        body: JSON.stringify({ p_token: token, p_kind: kind }),
        signal: AbortSignal.timeout(5000),
      });
      if (response.ok) { event = await response.json(); unavailable = !event; }
    } catch { /* Keep installation instructions available during a temporary outage. */ }
  }
  const appLink = `com.faveitapp://event-${kind}/${token}`;
  return (
    <main className="min-h-screen flex items-center justify-center bg-background px-6 py-16 text-baseText">
      <article className="w-full max-w-xl rounded-3xl bg-white p-7 shadow-lg sm:p-12">
        <Link href="/" className="font-bold text-xl">FaveIT</Link>
        <nav className="mt-4 flex gap-4 text-sm" aria-label="Language">
          <Link href={`?lang=en`} hrefLang="en">English</Link>
          <Link href={`?lang=ro`} hrefLang="ro">Română</Link>
        </nav>
        <h1 className="mt-8 text-3xl font-bold">{unavailable
          ? (ro ? "Invitația nu mai este disponibilă" : "This invitation is unavailable")
          : event?.name ?? (ro ? "Ești invitat(ă)!" : "You're invited!")}</h1>
        {event?.event_date && <p className="mt-3">{new Date(`${event.event_date}T12:00:00Z`).toLocaleDateString(ro ? "ro-RO" : "en-GB", { dateStyle: "long", timeZone: "UTC" })}</p>}
        {unavailable ? <p className="mt-5">{ro ? "Cere organizatorului o invitație nouă." : "Ask the host for a new invitation."}</p> : <>
          <p className="mt-5 leading-relaxed">{kind === "invite"
            ? (ro ? "Instalează FaveIT, apoi creează un cont sau autentifică-te cu adresa de email la care ai primit invitația. Vei găsi invitația în Evenimente → Invitații." : "Install FaveIT, then create an account or sign in with the email address that received this invitation. Find it under Events → Invited.")
            : (ro ? "Instalează FaveIT și creează un cont sau autentifică-te. Apoi revino la această pagină și deschide evenimentul pentru a participa ca invitat." : "Install FaveIT and create an account or sign in. Then return to this page and open the event to join as a guest.")}</p>
          <a href={appLink} className="mt-7 block rounded-xl bg-primary p-4 text-center font-bold">{ro ? "Deschide în FaveIT" : "Open in FaveIT"}</a>
          <p className="mt-6 text-sm">{ro ? "Nu ai încă aplicația?" : "Don't have the app yet?"}</p>
          <div className="mt-3 flex flex-wrap items-center gap-4">
            <AppStoreBtn url="https://apps.apple.com/app/faveit/id6753879405" />
            <PlayStoreBtn url="https://play.google.com/store/apps/details?id=com.faveitapp" />
          </div>
          <p className="mt-6 text-sm leading-relaxed">{ro ? "După instalare, poți reveni la acest link din email sau mesaj." : "After installing, you can return to this link from your email or message."}</p>
        </>}
      </article>
    </main>
  );
}
