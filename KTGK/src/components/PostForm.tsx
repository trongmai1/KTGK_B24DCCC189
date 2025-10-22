import React, { useState } from "react";
import type { Post } from "../types";

interface PostFormProps {
  onAddPost: (post: Post) => void;
}

const PostForm: React.FC<PostFormProps> = ({ onAddPost }) => {
  const [title, setTitle] = useState("");
  const [content, setContent] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;

    const newPost: Post = {
      id: Date.now(),
      title,
      content,
    };

    onAddPost(newPost);
    setTitle("");
    setContent("");
  };

  return (
    <form onSubmit={handleSubmit}>
      <h2>Tạo bài viết mới</h2>
      <div>
        <label>Tiêu đề: </label>
        <input value={title} onChange={(e) => setTitle(e.target.value)} />
      </div>
      <div>
        <label>Nội dung: </label>
        <textarea value={content} onChange={(e) => setContent(e.target.value)} />
      </div>
      <button type="submit">Thêm bài viết</button>
    </form>
  );
};

export default PostForm;
