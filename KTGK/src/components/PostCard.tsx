import React from 'react'
import type { Post } from '../types'
import { useNavigate } from 'react-router-dom'

interface Props {
  post: Post
  onDelete: (id: number) => void
}

const PostCard: React.FC<Props> = ({ post, onDelete }) => {
  const navigate = useNavigate()

  const short = (text: string) =>
    text.length > 100 ? text.slice(0, 100) + '...' : text

  const handleDelete = () => {
    if (confirm('Bạn có chắc muốn xóa bài viết này?')) {
      onDelete(post.id)
    }
  }

  return (
    <div
      style={{
        border: '1px solid #ddd',
        borderRadius: 8,
        padding: 12,
        marginBottom: 10,
        boxShadow: '0 2px 4px rgba(0,0,0,0.1)',
      }}
    >
      <h3 style={{ margin: '0 0 8px' }}>{post.title}</h3>
      <p style={{ marginBottom: 10 }}>{short(post.content)}</p>

      <div style={{ display: 'flex', gap: 8 }}>
        <button onClick={() => navigate(`/posts/${post.id}`)}>Đọc thêm</button>
        <button onClick={() => navigate(`/posts/edit/${post.id}`)}>Sửa</button>
        <button onClick={handleDelete}>Xóa</button>
      </div>
    </div>
  )
}

export default PostCard
