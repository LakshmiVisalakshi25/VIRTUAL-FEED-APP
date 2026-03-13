import { useEffect, useState } from "react"
import { FixedSizeList as List } from "react-window"
import { fetchPosts } from "../api/api"
import PostCard from "./PostCard"
import SkeletonPost from "./SkeletonPost"

function Feed() {

  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {

    const loadPosts = async () => {

      const data = await fetchPosts()

      setPosts(data)

      setLoading(false)

    }

    loadPosts()

  }, [])

  // Show skeleton loader while loading
  if (loading) {
    return (
      <div>
        <SkeletonPost />
        <SkeletonPost />
        <SkeletonPost />
      </div>
    )
  }

  const Row = ({ index, style }) => {

    const post = posts[index]

    if (!post) return null

    return (
      <div style={style}>
        <PostCard post={post} />
      </div>
    )
  }

  return (
    <List
      height={600}
      width={"100%"}
      itemCount={posts.length}
      itemSize={450}
    >
      {Row}
    </List>
  )

}

export default Feed