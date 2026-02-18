'use client';

import { useState, useEffect } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import Modal from '@/components/Modal';
import { PostCard } from '@/components/community/PostCard';
import { PostForm } from '@/components/community/PostForm';

interface Comment {
  _id: string;
  text: string;
  author: string;
  timestamp: string;
}

interface Post {
  _id: string;
  title: string;
  content: string;
  author: string;
  timestamp: string;
  comments: Comment[];
  likes?: string[];
}

const CommunityPage = () => {
  const { user, login } = useAuth();
  const [posts, setPosts] = useState<Post[]>([]);
  const [loading, setLoading] = useState(true);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [editingPost, setEditingPost] = useState<Post | null>(null);

  const fetchPosts = async () => {
    try {
      const response = await fetch('/api/cosmos/posts');
      if (!response.ok) throw new Error('Failed to fetch posts');
      const data = await response.json();
      setPosts(data);
    } catch (error) {
      console.error('Error fetching posts:', error);
    }
  };

  useEffect(() => {
    const initialFetch = async () => {
      setLoading(true);
      await fetchPosts();
      setLoading(false);
    };
    initialFetch();
    const interval = setInterval(fetchPosts, 5000); 
    return () => clearInterval(interval);
  }, []);

  const handleCreatePost = async (title: string, content: string) => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }
    try {
      const response = await fetch('/api/cosmos/posts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content, author: user.name }),
      });
      if (!response.ok) throw new Error('Failed to create post');
      await fetchPosts(); 
    } catch (error) {
      console.error('Error creating post:', error);
    }
  };

  const handleUpdatePost = async (title: string, content: string) => {
    if (!editingPost) return;
    try {
      const response = await fetch(`/api/cosmos/posts/${editingPost._id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ title, content }),
      });
      if (!response.ok) throw new Error('Failed to update post');
      setEditingPost(null);
      await fetchPosts(); 
    } catch (error) {
      console.error('Error updating post:', error);
    }
  };

  const handleDeletePost = async (postId: string) => {
    try {
      const response = await fetch(`/api/cosmos/posts/${postId}`, {
        method: 'DELETE',
      });
      if (!response.ok) throw new Error('Failed to delete post');
      await fetchPosts(); 
    } catch (error) {
      console.error('Error deleting post:', error);
    }
  };

  const handleLikePost = async (postId: string) => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }
    try {
      const response = await fetch(`/api/cosmos/posts/${postId}/like`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ userId: user.id }),
      });
      if (!response.ok) throw new Error('Failed to like post');
      await fetchPosts(); 
    } catch (error) {
      console.error('Error liking post:', error);
    }
  };

  const handleCommentSubmit = async (postId: string, commentText: string) => {
    if (!user) {
      setShowLoginModal(true);
      return;
    }
    try {
      const response = await fetch(`/api/cosmos/posts/${postId}/comments`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: commentText, author: user.name }),
      });
      if (!response.ok) throw new Error('Failed to post comment');
      await fetchPosts(); 
    } catch (error) {
      console.error('Error posting comment:', error);
    }
  };

  const handleLogin = () => {
    login('guest-user-id', 'Guest');
    setShowLoginModal(false);
  };

  return (
    <div className="bg-background-light dark:bg-background-dark min-h-screen text-text-light dark:text-text-dark">
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-primary-light dark:text-primary-dark">Community Forum</h1>
          <p className="text-lg text-gray-600 dark:text-gray-400 mt-2">Ask questions, share ideas, and connect with the community.</p>
        </header>

        <div className="flex flex-col md:flex-row gap-8">
          <aside className="md:w-1/3 lg:w-1/4">
            <div className="sticky top-8">
              <h2 className="text-2xl font-bold mb-4">Create a Post</h2>
              {user ? (
                <PostForm onSubmit={handleCreatePost} buttonText="Post" />
              ) : (
                <div className="bg-card-light dark:bg-card-dark p-6 rounded-lg text-center shadow-md">
                  <p className="mb-4">You must be logged in to create a post.</p>
                  <button onClick={() => setShowLoginModal(true)} className="w-full px-4 py-2 text-sm font-medium text-white bg-accent rounded-md hover:bg-opacity-90">
                    Log In
                  </button>
                </div>
              )}
            </div>
          </aside>

          <main className="md:w-2/3 lg:w-3/4">
            {loading ? (
              <p>Loading posts...</p>
            ) : posts.length > 0 ? (
              posts.map(post => (
                <PostCard
                  key={post._id}
                  post={post}
                  onLike={handleLikePost}
                  onCommentSubmit={handleCommentSubmit}
                  onDelete={handleDeletePost}
                  onEdit={() => setEditingPost(post)}
                />
              ))
            ) : (
              <div className="text-center py-12 bg-card-light dark:bg-card-dark rounded-lg shadow-md">
                <h2 className="text-xl font-semibold">No posts yet.</h2>
                <p className="text-gray-500">Be the first to start a conversation!</p>
              </div>
            )}
          </main>
        </div>
      </div>

      <Modal title="Login Required" show={showLoginModal} onClose={() => setShowLoginModal(false)}>
        <p className="mb-4">You need to be logged in to perform this action.</p>
        <div className="flex justify-end">
          <button onClick={handleLogin} className="px-4 py-2 text-sm font-medium text-white bg-accent rounded-md hover:bg-opacity-90">
            Log In
          </button>
        </div>
      </Modal>

      {editingPost && (
        <Modal title="Edit Post" show={!!editingPost} onClose={() => setEditingPost(null)}>
          <PostForm
            onSubmit={handleUpdatePost}
            initialData={{ title: editingPost.title, content: editingPost.content }}
            buttonText="Update Post"
            onCancel={() => setEditingPost(null)}
          />
        </Modal>
      )}
    </div>
  );
};

export default CommunityPage;
