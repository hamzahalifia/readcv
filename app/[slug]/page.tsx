import { promises as fs } from 'fs';
import { notFound } from 'next/navigation';
import CaseStudy from './CaseStudy';

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const cvFile = await fs.readFile(process.cwd() + '/public/content/profileData.json', 'utf8');
  const cv = JSON.parse(cvFile);

  const slug = (await params).slug;
  if (!/^[a-z0-9_-]+$/i.test(slug)) notFound();

  const file = await fs.readFile(process.cwd() + `/public/content/${slug}.md`, 'utf8').catch((error: NodeJS.ErrnoException) => {
    if (error.code === 'ENOENT') notFound();
    throw error;
  });

  return (
    <div>
      <CaseStudy cv={cv} markdownText={file} />
    </div>
  );
}
