import { useState } from "react"
import Feed from "./components/Feed"
import CreatePostModal from "./components/CreatePostModal"
import { Toaster, toast } from "react-hot-toast"

function App() {

  const [showModal, setShowModal] = useState(false)

  return (
    
    <div className="min-h-screen bg-gray-100 p-8">
 <button onClick={() => toast.success("Test Toast!")}>
Test Toast
</button>
      <Toaster position="top-right" />

      <div className="flex justify-between items-center mb-6">

        <h1 className="text-3xl font-bold">
          Social Feed
        </h1>

        <button
          onClick={() => setShowModal(true)}
          className="bg-blue-500 text-white px-4 py-2 rounded"
        >
          Create Post
        </button>

      </div>

      <Feed />

      {showModal && (
        <CreatePostModal closeModal={() => setShowModal(false)} />
      )}

    </div>
  )
}

export default App