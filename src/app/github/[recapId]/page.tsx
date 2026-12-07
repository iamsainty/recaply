import GithubRecapPageClient from "./GithubRecapPageClient";

interface Props {
  params: Promise<{
    recapId: string;
  }>;
}

export default async function GithubRecapPage({ params }: Props) {
  const { recapId } = await params;

  return <GithubRecapPageClient recapId={recapId} />;
}
