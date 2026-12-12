import InvitationLanding, { invitationMetadata } from "@/components/events/invitationLanding";
export const metadata = invitationMetadata;
export const dynamic = "force-dynamic";
export default async function Page({ params, searchParams }: {
  params: Promise<{ token: string }>; searchParams: Promise<{ lang?: string }>;
}) {
  return <InvitationLanding token={(await params).token} kind="share" language={(await searchParams).lang ?? "en"} />;
}
