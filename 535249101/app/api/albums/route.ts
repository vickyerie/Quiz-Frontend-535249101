import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export async function GET() {
  try {
    const albums = await prisma.album.findMany({
      orderBy: {
        createdAt: 'desc',
      },
    });
    return NextResponse.json(albums);
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to fetch albums' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { title, artist, year, genre, coverUrl, description } = body;

    if (!title || !artist || !year || !genre || !coverUrl) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      );
    }

    const album = await prisma.album.create({
      data: {
        title,
        artist,
        year: parseInt(year),
        genre,
        coverUrl,
        description: description || '',
      },
    });

    return NextResponse.json(album, { status: 201 });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to create album' },
      { status: 500 }
    );
  }
}