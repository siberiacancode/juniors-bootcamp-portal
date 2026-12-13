import { ImageResponse } from 'next/og';

import { tasksSource } from '@/lib/source';
import { getNunito, getOGTemplateBase } from '@/og';

interface TaskOpenGraphImageProps {
  params: Promise<{
    slug: string[];
  }>;
}

export const GET = async (_request: Request, { params }: TaskOpenGraphImageProps) => {
  const { slug } = await params;
  const page = tasksSource.getPage(slug);

  if (!page) return new Response(null, { status: 404 });

  const [src, bold, regular] = await Promise.all([
    getOGTemplateBase('task'),
    getNunito(700),
    getNunito(400)
  ]);
  const title = page.data.title.toUpperCase();
  const fontSize = title.length > 32 ? 64 : title.length > 14 ? 80 : 112;

  return new ImageResponse(
    <div style={{ display: 'flex', width: '100%', height: '100%', fontFamily: 'Nunito' }}>
      <img alt='' height={630} src={src} width={1200} />
      <div
        style={{
          display: 'flex',
          flexDirection: 'column',
          position: 'absolute',
          bottom: 72,
          left: 72,
          right: 72,
          gap: 32
        }}
      >
        <div
          style={{
            color: '#141414',
            fontSize,
            fontWeight: 700,
            lineHeight: 1.05,
            overflow: 'hidden',
            textOverflow: 'ellipsis',
            display: '-webkit-box',
            WebkitBoxOrient: 'vertical',
            WebkitLineClamp: 2
          }}
        >
          {title}
        </div>
        {page.data.description && (
          <div
            style={{
              color: '#969696',
              fontSize: 34,
              fontWeight: 400,
              lineHeight: 1.35,
              overflow: 'hidden',
              textOverflow: 'ellipsis',
              display: '-webkit-box',
              WebkitBoxOrient: 'vertical',
              WebkitLineClamp: 2
            }}
          >
            {page.data.description}
          </div>
        )}
      </div>
    </div>,
    {
      width: 1200,
      height: 630,
      fonts: [bold, regular]
    }
  );
};
