import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

export async function PUT(
  req: NextRequest,
  { params: { id } }: { params: { id: string } }
) {
  try {
    const { userId } = await req.json();
    const postId = new ObjectId(id);

    if (!userId) {
      return NextResponse.json({ error: 'User ID is required' }, { status: 400 });
    }

    const { db } = await connectToDatabase();
    const postsCollection = db.collection('posts');

    const post = await postsCollection.findOne({ _id: postId });

    if (!post) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    const likes = post.likes || [];
    const userHasLiked = likes.includes(userId);

    const update = userHasLiked
      ? { $pull: { likes: userId } } // Unlike
      : { $addToSet: { likes: userId } }; // Like

    await postsCollection.updateOne({ _id: postId }, update);

    const updatedPost = await postsCollection.findOne({ _id: postId });

    return NextResponse.json(updatedPost, { status: 200 });

  } catch (error) {
    console.error('Failed to update likes:', error);
    if (error instanceof Error && error.name === 'BSONTypeError') {
      return NextResponse.json({ error: 'Invalid post ID format' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Failed to update likes' }, { status: 500 });
  }
}
