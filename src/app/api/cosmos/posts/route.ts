import { NextRequest, NextResponse } from 'next/server';

import { connectToDatabase } from '@/lib/mongodb';
import { ObjectId } from 'mongodb';

// GET handler to fetch all posts
export async function GET() {
  try {
    const { db } = await connectToDatabase();
    const posts = await db.collection('posts').find({}).sort({ timestamp: -1 }).toArray();
    return NextResponse.json(posts);
  } catch (error) {
    console.error('Failed to fetch posts:', error);
    return NextResponse.json({ error: 'Failed to fetch posts' }, { status: 500 });
  }
}

// POST handler to create a new post
export async function POST(req: NextRequest) {
  try {
    const { title, content, author } = await req.json();

    if (!title || !content || !author) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const { db } = await connectToDatabase();
    const newPost = {
      title,
      content,
      author,
      timestamp: new Date(),
      comments: [],
    };

    const result = await db.collection('posts').insertOne(newPost);

    return NextResponse.json({ ...newPost, _id: result.insertedId }, { status: 201 });
  } catch (error) {
    console.error('Failed to create post:', error);
    return NextResponse.json({ error: 'Failed to create post' }, { status: 500 });
  }
}
