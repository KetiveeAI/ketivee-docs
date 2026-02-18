'use client';

import { useState } from 'react';
import { useAuth } from '@/contexts/AuthContext';
import { FaHeart, FaRegHeart, FaComment, FaEdit, FaTrash } from 'react-icons/fa';

// Types (can be moved to a shared file later)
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

interface PostCardProps {
  post: Post;
  onLike: (postId: string) => void;
  onCommentSubmit: (postId: string, commentText: string) => void;
  onDelete: (postId: string) => void;
  onEdit: (post: Post) => void;
}

const formatTimestamp = (timestamp: string) => {
  return new Date(timestamp).toLocaleString();
};

export function PostCard({ post, onLike, onCommentSubmit, onDelete, onEdit }: PostCardProps) {
  const { user } = useAuth();
  const [commentText, setCommentText] = useState('');
  const [showComments, setShowComments] = useState(false);

  const hasLiked = user && post.likes?.includes(user.id);

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!commentText.trim()) return;
    onCommentSubmit(post._id, commentText);
    setCommentText('');
  };

  return (
    <div className="bg-card-light dark:bg-card-dark rounded-lg shadow-md border border-gray-200 dark:border-gray-700 p-6 mb-6 transition-all duration-300 hover:shadow-lg">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center">
          {/* Placeholder for author avatar */}
          <div className="w-10 h-10 rounded-full bg-accent mr-3"></div>
          <div>
            <p className="font-bold text-text-light dark:text-text-dark">{post.author}</p>
            <p className="text-xs text-gray-500 dark:text-gray-400">{formatTimestamp(post.timestamp)}</p>
          </div>
        </div>
        {user?.name === post.author && (
          <div className="flex items-center space-x-2">
            <button onClick={() => onEdit(post)} className="text-gray-500 hover:text-accent transition-colors">
              <FaEdit />
            </button>
            <button onClick={() => onDelete(post._id)} className="text-gray-500 hover:text-red-500 transition-colors">
              <FaTrash />
            </button>
          </div>
        )}
      </div>

      <h2 className="text-2xl font-bold mb-2 text-text-light dark:text-text-dark">{post.title}</h2>
      <p className="text-gray-600 dark:text-gray-300 mb-4 whitespace-pre-wrap">{post.content}</p>

      <div className="flex items-center justify-start space-x-6 border-t border-b border-gray-200 dark:border-gray-700 py-2">
        <button onClick={() => onLike(post._id)} className="flex items-center space-x-2 text-gray-500 hover:text-red-500 transition-colors">
          {hasLiked ? <FaHeart className="text-red-500" /> : <FaRegHeart />}
          <span>{post.likes?.length || 0} Likes</span>
        </button>
        <button onClick={() => setShowComments(!showComments)} className="flex items-center space-x-2 text-gray-500 hover:text-accent transition-colors">
          <FaComment />
          <span>{post.comments.length} Comments</span>
        </button>
      </div>

      {showComments && (
        <div className="mt-4 space-y-4">
          {post.comments.map(comment => (
            <div key={comment._id} className="bg-background-light dark:bg-background-dark p-3 rounded-lg">
              <p className="font-semibold text-sm text-text-light dark:text-text-dark">{comment.author}</p>
              <p className="text-xs text-gray-500 dark:text-gray-400 mb-1">{formatTimestamp(comment.timestamp)}</p>
              <p className="text-sm text-gray-700 dark:text-gray-300">{comment.text}</p>
            </div>
          ))}
          {user && (
            <form onSubmit={handleCommentSubmit} className="flex items-center space-x-2 mt-4">
              <input
                type="text"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Add a comment..."
                className="flex-grow mt-1 block w-full px-3 py-2 bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-md shadow-sm focus:outline-none focus:ring-accent focus:border-accent"
              />
              <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-accent rounded-md hover:bg-opacity-90">
                Post
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}