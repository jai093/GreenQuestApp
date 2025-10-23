import React, { useState } from 'react';
import { Post } from '../contexts/DataContext';
import { UserCircleIcon, StarIcon, StarIconOutline, ShareIcon } from '../constants';
import { useAuth } from '../contexts/AuthContext';
import { useData } from '../contexts/DataContext';

interface PostCardProps {
  post: Post;
}

const PostCard: React.FC<PostCardProps> = ({ post }) => {
  const { currentUser } = useAuth();
  const { likePost } = useData();
  const [copied, setCopied] = useState(false);

  const timeAgo = (dateString: string) => {
      const date = new Date(dateString);
      const seconds = Math.floor((new Date().getTime() - date.getTime()) / 1000);
      let interval = seconds / 31536000;
      if (interval > 1) return Math.floor(interval) + "y";
      interval = seconds / 2592000;
      if (interval > 1) return Math.floor(interval) + "m";
      interval = seconds / 86400;
      if (interval > 1) return Math.floor(interval) + "d";
      interval = seconds / 3600;
      if (interval > 1) return Math.floor(interval) + "h";
      interval = seconds / 60;
      if (interval > 1) return Math.floor(interval) + "m";
      return Math.floor(seconds) + "s";
  }
  
  const handleLike = () => {
    if (currentUser) {
      likePost(post.id, currentUser.id);
    }
  };

  const handleShare = async () => {
    const shareText = `Check out this post on GreenQuest by ${post.userName}:\n\n"${post.content}"`;
    try {
        await navigator.clipboard.writeText(shareText);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000); // Hide message after 2 seconds
    } catch (err) {
        console.error('Failed to copy text: ', err);
        alert('Failed to copy link.');
    }
  };

  const userHasLiked = currentUser && post.likes?.includes(currentUser.id);
  const totalLikes = post.likes?.length || 0;


  return (
    <div className="bg-white rounded-2xl shadow-md border border-brown-light/30 overflow-hidden">
      <div className="p-4">
        <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
                <UserCircleIcon className="w-12 h-12 text-brown-light" />
                <div>
                    <p className="font-bold text-brown-dark">{post.userName}</p>
                    <p className="text-sm text-brown-dark/70">{timeAgo(post.timestamp)} ago</p>
                </div>
            </div>
             <p className="text-xs font-bold bg-green-light/40 text-green-dark px-2 py-1 rounded-full">{post.school || post.authorRole}</p>
        </div>
        <p className="my-4 text-brown-dark/90 whitespace-pre-wrap">{post.content}</p>
      </div>

      {post.mediaUrl && (
        <div className="bg-brown-light/20">
          {post.mediaType === 'image' ? (
            <img src={post.mediaUrl} alt="Post content" className="w-full max-h-[70vh] object-contain" />
          ) : (
            <video src={post.mediaUrl} controls className="w-full max-h-[70vh]" />
          )}
        </div>
      )}
      
      {totalLikes > 0 && (
        <div className="px-4 py-2 border-t">
          <span className="text-sm text-brown-dark font-semibold flex items-center">
            <StarIcon className="w-5 h-5 text-blue-light mr-1"/>
            {totalLikes} {totalLikes === 1 ? 'Like' : 'Likes'}
          </span>
        </div>
      )}

      <div className="p-2 border-t flex justify-around">
          <button 
            onClick={handleLike}
            className={`flex-1 flex justify-center items-center space-x-2 text-center py-2 rounded-lg font-semibold transition-colors hover:bg-brown-light/20 ${userHasLiked ? 'text-blue-dark' : 'text-brown-dark'}`}>
            {userHasLiked ? 
                <StarIcon className="w-6 h-6"/> :
                <StarIconOutline className="w-6 h-6"/>
            }
            <span>Like</span>
          </button>
          <button
             onClick={handleShare}
             className="flex-1 flex justify-center items-center space-x-2 text-center py-2 rounded-lg text-brown-dark font-semibold hover:bg-brown-light/20">
            <ShareIcon className="w-6 h-6"/>
            <span>{copied ? 'Copied!' : 'Share'}</span>
          </button>
      </div>
    </div>
  );
};

export default PostCard;