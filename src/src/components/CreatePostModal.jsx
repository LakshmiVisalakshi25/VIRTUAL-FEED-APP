import { useState } from "react"
import { useDropzone } from "react-dropzone"
import imageCompression from "browser-image-compression"
import { createPost } from "../api/api"
import toast from "react-hot-toast"

function CreatePostModal({ closeModal }) {

  const [caption, setCaption] = useState("")
  const [image, setImage] = useState(null)

  const onDrop = async (acceptedFiles) => {

    const file = acceptedFiles[0]

    const options = {
      maxSizeMB: 0.5,
      maxWidthOrHeight: 800,
      useWebWorker: true
    }

    const compressedFile = await imageCompression(file, options)

    const previewUrl = URL.createObjectURL(compressedFile)

    setImage(previewUrl)
  }

  const { getRootProps, getInputProps } = useDropzone({
    onDrop,
    accept: { "image/*": [] }
  })

  const handleSubmit = async () => {

    if (!image) {
      alert("Please upload an image first")
      return
    }

    const newPost = {
      userId: 1,
      imageUrl: image,
      caption: caption || "New Post",
      likes: 0,
      isLiked: false
    }

    await createPost(newPost)

    toast.success("Post created successfully 🎉")

    closeModal()

    // delay so toast becomes visible
    setTimeout(() => {
      window.location.reload()
    }, 1500)
  }

  return (

    <div className="fixed inset-0 bg-black bg-opacity-40 flex justify-center items-center">

      <div className="bg-white p-6 rounded-xl w-96">

        <h2 className="text-xl font-bold mb-4">Create Post</h2>

        <input
          type="text"
          placeholder="Write a caption..."
          value={caption}
          onChange={(e) => setCaption(e.target.value)}
          className="border p-2 w-full mb-4"
        />

        <div
          {...getRootProps()}
          className="border-dashed border-2 p-6 text-center cursor-pointer"
        >
          <input {...getInputProps()} />
          Upload Image
        </div>

        {image && (
          <img
            src={image}
            alt="preview"
            className="mt-4 rounded-lg"
          />
        )}

        <button
          onClick={handleSubmit}
          className="mt-4 bg-green-500 text-white px-4 py-2 rounded"
        >
          Post
        </button>

        <button
          onClick={closeModal}
          className="mt-2 bg-gray-400 text-white px-4 py-2 rounded"
        >
          Cancel
        </button>

      </div>

    </div>

  )
}

export default CreatePostModal