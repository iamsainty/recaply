import PublicGithubRecapPageClient from "./PublicGithubRecapPageClient";

interface Props {
  params: Promise<{
    recapId: string;
  }>;
}

export default async function GithubRecapViewPage({ params }: Props) {
  const { recapId } = await params;

  return <PublicGithubRecapPageClient recapId={recapId} />;
}
