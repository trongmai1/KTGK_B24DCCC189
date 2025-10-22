import React, { useState } from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import type { Post } from './types'
import { samplePosts } from './data/samplePosts'
import Navbar from './components/Navbar'
import PostList from './components/PostList'
import PostDetail from './components/PostDetail'
import PostForm from './components/PostForm'


const App: React.FC = () => {
  const [posts, setPosts] = useState<Post[]>(samplePosts);

  const handleAddPost = (newPost: Post) => {
    setPosts((prev) => [...prev, newPost]);
  };

  return (
    <div style={{ padding: "20px" }}>
      <Navbar />
      <Routes>
        <Route path="/" element={<Navigate to="/posts" />} />
        <Route path="/posts" element={<PostList posts={posts} />} />
        <Route path="/posts/:id" element={<PostDetail posts={posts} />} />
        <Route path="/posts/create" element={<PostForm onAddPost={handleAddPost} />} />
      </Routes>
    </div>
  );
};

export default App;
