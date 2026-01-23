import { NextRequest, NextResponse } from 'next/server';
import { connectToDatabase } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

// DELETE handler to remove a post by ID
export async function DELETE(
  req: NextRequest,
  { params: { id } }: { params: { id: string } }
) {
  try {
    const { db } = await connectToDatabase();
    const postId = new ObjectId(id);

    const result = await db.collection('posts').deleteOne({ _id: postId });

    if (result.deletedCount === 0) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    return new NextResponse(null, { status: 204 }); // No Content
  } catch (error) {
    console.error('Failed to delete post:', error);
    // Handle potential invalid ObjectId error
    if (error instanceof Error && error.name === 'BSONTypeError') {
      return NextResponse.json({ error: 'Invalid post ID format' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Failed to delete post' }, { status: 500 });
  }
}

// PUT handler to update a post by ID
export async function PUT(
  req: NextRequest,
  { params: { id } }: { params: { id: string } }
) {
  try {
    const { title, content } = await req.json();
    const postId = new ObjectId(id);

    if (!title || !content) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const { db } = await connectToDatabase();

    const result = await db.collection('posts').updateOne(
      { _id: postId },
      { $set: { title, content, updatedAt: new Date() } }
    );

    if (result.matchedCount === 0) {
      return NextResponse.json({ error: 'Post not found' }, { status: 404 });
    }

    const updatedPost = await db.collection('posts').findOne({ _id: postId });

    return NextResponse.json(updatedPost, { status: 200 });
  } catch (error) {
    console.error('Failed to update post:', error);
    if (error instanceof Error && error.name === 'BSONTypeError') {
      return NextResponse.json({ error: 'Invalid post ID format' }, { status: 400 });
    }
    return NextResponse.json({ error: 'Failed to update post' }, { status: 500 });
  }
}
