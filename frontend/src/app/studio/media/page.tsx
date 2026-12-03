import { StudioShell } from "@/components/studio-shell";
import { PageHeader, StatusPill } from "@/components/studio-ui";
import { mediaLink } from "@/lib/media-links.mjs";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default function MediaStudio() {
  const modules = [
    { title: "AI clipping", body: "Find highlights in long recordings, reframe and caption short videos.", href: mediaLink(process.env.BLASTER_MEDIA_CLIP_URL), setup: "Configure the private clipping service." },
    { title: "Transcript editor", body: "Edit speech, remove pauses and prepare an editable video timeline.", href: mediaLink(process.env.BLASTER_MEDIA_TRANSCRIPT_URL), setup: "Configure the editor workspace or use the desktop editor." },
    { title: "Advanced video", body: "Develop a story, refine a timeline and finish branded productions.", href: mediaLink(process.env.BLASTER_MEDIA_EDITOR_URL), setup: "Configure the existing private production studio." },
  ];
  return <StudioShell eyebrow="Media operations">
    <PageHeader kicker="Media" title="Repurpose your footage." body="One workspace for clipping, editing and finished creative. Each connected engine retains its own access controls and storage. A configured link is not evidence of a working deployment." />
    <div className="space-y-6 p-6 lg:p-10">
      <section className="grid gap-4 md:grid-cols-2 xl:grid-cols-3" aria-label="Media tools">
        {modules.map((item) => <article key={item.title} className="flex flex-col gap-4 rounded-[22px] border border-black/7 bg-white p-5">
          <StatusPill tone={item.href ? "blue" : "neutral"}>{item.href ? "Link configured · unverified" : "Setup required"}</StatusPill>
          <h3 className="text-xl font-semibold tracking-tight">{item.title}</h3>
          <p className="flex-1 text-sm leading-6 text-black/65">{item.body}</p>
          {item.href ? <a href={item.href} target="_blank" rel="noopener noreferrer" className="rounded-xl bg-black px-4 py-3 text-center text-sm font-medium text-white focus-visible:outline-2 focus-visible:outline-offset-2">Open workspace <span className="sr-only">(new tab)</span></a> : <p className="rounded-xl bg-[#f1f1ee] p-3 text-sm text-black/65">{item.setup}</p>}
        </article>)}
      </section>
      <section className="rounded-[22px] border border-black/7 bg-white p-5">
        <h3 className="text-xl font-semibold tracking-tight">Review and distribute</h3>
        <p className="mt-2 text-sm leading-6 text-black/65">Keep the original recording and transcript. Review exports before transferring approved assets into the existing creative workflow. Paid generation and publishing remain subject to the existing approval controls. Automatic handoff is not enabled by this workspace.</p>
        <div className="mt-4 flex flex-wrap gap-3"><Link href="/studio/library" className="rounded-xl border border-black/15 px-4 py-2 text-sm font-medium">Creative library</Link><Link href="/studio/calendar" className="rounded-xl border border-black/15 px-4 py-2 text-sm font-medium">Publishing calendar</Link></div>
      </section>
    </div>
  </StudioShell>;
}
