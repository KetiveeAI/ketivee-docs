import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';

export async function POST(req: NextRequest) {
  try {
    const { pathname, feedbackType } = await req.json();

    if (!pathname || !['like', 'dislike'].includes(feedbackType)) {
      return NextResponse.json({ error: 'Invalid request body' }, { status: 400 });
    }

    const { db } = await connectToDatabase();
    const feedbackCollection = db.collection('page_feedback');

    const update = {
      $inc: {
        [feedbackType === 'like' ? 'likes' : 'dislikes']: 1,
      },
    };

    await feedbackCollection.updateOne({ pathname }, update, { upsert: true });

    return NextResponse.json({ message: 'Feedback recorded' }, { status: 200 });

  } catch (error) {
    console.error('Failed to record feedback:', error);
    return NextResponse.json({ error: 'Failed to record feedback' }, { status: 500 });
  }
}
