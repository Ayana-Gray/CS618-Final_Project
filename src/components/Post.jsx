import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'
import { User } from './User.jsx'
import { addLike } from '../api/posts.js'
import { jwtDecode } from 'jwt-decode'
import { useEffect, useState } from 'react'
import { useAuth } from '../contexts/AuthContext.jsx'

export function Post({
  title,
  contents,
  author,
  ingredients,
  image,
  _id,
  likes = [],
  fullPost = false,
}) {
  const [token] = useAuth()
  const [liked, setLiked] = useState(false)
  const [error, setError] = useState('')
  const [likeCount, setLikeCount] = useState(likes.length)
  useEffect(() => {
    setLikeCount(likes.length)
  }, [likes.length])
  const userId = token ? jwtDecode(token).sub : null
  const alreadyLiked = likes.some((likeId) => String(likeId) === String(userId))
  const isLiked = alreadyLiked || liked
  async function handleLike() {
    try {
      const updatedPost = await addLike(token, _id)
      setLikeCount(updatedPost.likes.length)
      setLiked(true)
    } catch (err) {
      setError(err.message)
    }
  }

  return (
    <article className='user-post'>
      {image && <img src={image} alt={title} />}
      {fullPost ? (
        <h3>{title}</h3>
      ) : (
        <Link to={`/posts/${_id}`}>
          <h3>{title}</h3>
        </Link>
      )}
      <div style={{ whiteSpace: 'pre-line' }}>
        <h4>Ingredients</h4>
        {ingredients}
      </div>
      <br />
      <div style={{ whiteSpace: 'pre-line' }}>
        <h4>Recipe</h4>
        {contents}
      </div>
      {author && (
        <em>
          <br />
          Written by{' '}
          <strong>
            <User id={author} />
          </strong>
          <br />
        </em>
      )}
      <input
        type='button'
        value={isLiked ? 'Liked' : 'Like'}
        disabled={!token || isLiked}
        onClick={handleLike}
      />
      <span> {likeCount}</span>
      {error && <p role='alert'>{error}</p>}
    </article>
  )
}

Post.propTypes = {
  title: PropTypes.string.isRequired,
  image: PropTypes.string,
  ingredients: PropTypes.string,
  contents: PropTypes.string,
  author: PropTypes.string,
  _id: PropTypes.string.isRequired,
  likes: PropTypes.arrayOf(PropTypes.string),
  fullPost: PropTypes.bool,
}
