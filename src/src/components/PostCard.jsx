import { useState } from "react"

function PostCard({ post }) {

  const [likes, setLikes] = useState(post.likes)
  const [liked, setLiked] = useState(post.isLiked)

  const handleLike = () => {

    if (liked) {
      setLikes(likes - 1)
    } else {
      setLikes(likes + 1)
    }

    setLiked(!liked)

  }

  return (

    <div className="bg-white rounded-xl shadow-md mb-6 overflow-hidden">

      <img
        src={post.imageUrl}
        alt="post"
        className="w-full h-72 object-cover"
      />

      <div className="p-4">

        <p className="font-semibold">{post.caption}</p>

        <button
          onClick={handleLike}
          className="mt-2 text-red-500 font-bold"
        >
          {liked ? "❤️" : "🤍"} {likes} Likes
        </button>

      </div>

    </div>

  )

}

export default PostCard