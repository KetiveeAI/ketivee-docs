import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

interface Comment {
  _id: ObjectId;
  text: string;
  author: string;
  timestamp: Date;
}

interface Post {
  _id: ObjectId;
  title: string;
  content: string;
  author: string;
  timestamp: Date;
  comments: Comment[];
}

// POST handler to add a comment to a post
export async function POST(
  req: NextRequest,
  { params: { id } }: { params: { id: string } }
) {
  try {
    const { text, author } = await req.json();
    const postId = new ObjectId(id);

    if (!text || !author) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const { db } = await connectToDatabase();
    const postsCollection = db.collection<Post>('posts');

    const newComment: Comment = {
      _id: new ObjectId(),
      text,
      author,
      timestamp: new Date(),
    };

    const result = await postsCollection.updateOne(
      { _id: postId },
      { $push: { comments: newComment } }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    return NextResponse.json(newComment, { status: 201 });
  } catch (error) {
    console.error('Failed to add comment:', error);
    if (error instanceof Error && error.name === 'BSONTypeError') {
      return NextResponse.json({ error: 'Invalid post ID format' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Failed to add comment' }, { status: 500 });
  }
}
