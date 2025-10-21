import { useState, useEffect } from 'react'
import { Plus, Heart, MessageCircle, Share, Plane, Upload, Image as ImageIcon, X, Zap } from 'lucide-react'

interface Post {
  id: number
  author: string
  authorRole: string
  content: string
  image?: string
  images?: string[]
  likes: number
  comments: number
  timestamp: string
}

const CodingDrone = () => {
  const [showUploadModal, setShowUploadModal] = useState(false)
  
  // 기본 샘플 데이터
  const defaultPosts: Post[] = [
    {
      id: 1,
      author: "주현돈",
      authorRole: "교사",
      content: "드론 코딩의 첫 걸음을 시작해봅시다! 🚁✨\n\n실제 드론의 다양한 모습을 보여드릴게요!",
      images: ["/코딩드론1.jpg", "/코딩드론2.jpg", "/코딩드론3.jpg", "/코딩드론4.jpg", "/코딩드론5.jpg", "/코딩드론6.jpg", "/코딩드론7.jpg"],
      likes: 42,
      comments: 18,
      timestamp: "1시간 전"
    },
    {
      id: 2,
      author: "김학생",
      authorRole: "중등2",
      content: "드론으로 미션을 완수해봤어요! 🎯\n\n코딩으로 드론의 경로를 설정하고 장애물을 피해 목표지점에 도착시키는 미션을 성공했어요. 정말 재미있었어요!",
      likes: 35,
      comments: 12,
      timestamp: "3시간 전"
    },
    {
      id: 3,
      author: "박학부모",
      authorRole: "학부모",
      content: "아이가 드론 코딩을 배우고 있는데 정말 흥미로워해요! 🤖\n\n드론이 코드에 따라 정확히 움직이는 모습을 보니 코딩의 실용성을 느낄 수 있었어요. 추천합니다!",
      likes: 28,
      comments: 15,
      timestamp: "6시간 전"
    },
    {
      id: 4,
      author: "이학생",
      authorRole: "고등1",
      content: "드론으로 촬영 미션을 완수했어요! 📸\n\n코딩으로 드론의 비행 경로를 설정하고 특정 지점에서 사진을 찍는 미션을 성공했어요. 드론의 정밀한 제어가 인상적이었어요.",
      likes: 51,
      comments: 23,
      timestamp: "1일 전"
    },
    {
      id: 5,
      author: "최선생님",
      authorRole: "교사",
      content: "드론 코딩 교육의 미래에 대해 생각해봅니다 💭\n\n드론과 같은 실제 하드웨어를 다루면서 코딩을 배우면 학생들이 더욱 흥미를 느끼고 실용적인 프로그래밍 능력을 기를 수 있어요.",
      likes: 39,
      comments: 21,
      timestamp: "2일 전"
    }
  ]

  // localStorage에서 게시글 불러오기
  const loadPosts = (): Post[] => {
    try {
      const savedPosts = localStorage.getItem('codingDronePosts')
      if (savedPosts) {
        return JSON.parse(savedPosts)
      }
    } catch (error) {
      console.error('게시글 불러오기 실패:', error)
    }
    return defaultPosts
  }

  const [posts, setPosts] = useState<Post[]>(loadPosts)

  const [newPost, setNewPost] = useState({
    author: "",
    authorRole: "",
    content: "",
    image: "",
    imageFile: null as File | null
  })

  // localStorage에 게시글 저장
  const savePosts = (postsToSave: Post[]) => {
    try {
      localStorage.setItem('codingDronePosts', JSON.stringify(postsToSave))
    } catch (error) {
      console.error('게시글 저장 실패:', error)
    }
  }

  // 컴포넌트 마운트 시 게시글 불러오기
  useEffect(() => {
    setPosts(loadPosts())
  }, [])

  const handleSubmitPost = (e: React.FormEvent) => {
    e.preventDefault()
    if (!newPost.content.trim()) return

    let imageUrl = ""
    if (newPost.imageFile) {
      imageUrl = URL.createObjectURL(newPost.imageFile)
    }

    // 새로운 ID 생성 (기존 게시글 중 가장 큰 ID + 1)
    const newId = posts.length > 0 ? Math.max(...posts.map(p => p.id)) + 1 : 1

    const post: Post = {
      id: newId,
      author: newPost.author || "익명",
      authorRole: newPost.authorRole || "학생",
      content: newPost.content,
      image: imageUrl,
      likes: 0,
      comments: 0,
      timestamp: "방금 전"
    }

    const updatedPosts = [post, ...posts]
    setPosts(updatedPosts)
    savePosts(updatedPosts) // localStorage에 저장
    
    setNewPost({ author: "", authorRole: "", content: "", image: "", imageFile: null })
    setShowUploadModal(false)
    
    alert('게시글이 성공적으로 저장되었습니다!')
  }

  const toggleLike = (postId: number) => {
    const updatedPosts = posts.map(post => 
      post.id === postId 
        ? { ...post, likes: post.likes + 1 }
        : post
    )
    setPosts(updatedPosts)
    savePosts(updatedPosts) // localStorage에 저장
  }

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      setNewPost({ ...newPost, imageFile: file })
    }
  }

  const removeImage = () => {
    setNewPost({ ...newPost, imageFile: null })
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-max py-8">
        {/* 헤더 */}
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center space-x-3">
            <div className="p-3 bg-blue-100 rounded-full relative">
              <Plane className="h-8 w-8 text-blue-600" />
              <Zap className="h-4 w-4 text-blue-500 absolute -top-1 -right-1" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">코딩드론</h1>
              <p className="text-gray-600">드론과 함께하는 코딩 학습을 공유해보세요</p>
            </div>
          </div>
          
          {/* 업로드 버튼 */}
          <button
            onClick={() => setShowUploadModal(true)}
            className="flex items-center space-x-2 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            <Plus className="h-5 w-5" />
            <span>글쓰기</span>
          </button>
        </div>

        {/* 게시글 목록 */}
        <div className="max-w-2xl mx-auto space-y-6">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
              {/* 게시글 헤더 */}
              <div className="p-4 border-b border-gray-100">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-blue-500 to-cyan-600 rounded-full flex items-center justify-center">
                    <span className="text-white font-semibold text-sm">
                      {post.author.charAt(0)}
                    </span>
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{post.author}</h3>
                    <p className="text-sm text-gray-500">{post.authorRole} • {post.timestamp}</p>
                  </div>
                </div>
              </div>

              {/* 게시글 내용 */}
              <div className="p-4">
                <p className="text-gray-800 whitespace-pre-line">{post.content}</p>
                {post.images && post.images.length > 0 && (
                  <div className="mt-4">
                    {post.images.length === 1 ? (
                      <img 
                        src={post.images[0]} 
                        alt="게시글 이미지" 
                        className="w-full h-auto object-contain rounded-lg"
                      />
                    ) : (
                      <div className="space-y-2">
                        {post.images.map((image, index) => (
                          <img 
                            key={index}
                            src={image} 
                            alt={`게시글 이미지 ${index + 1}`} 
                            className="w-full h-auto object-contain rounded-lg"
                          />
                        ))}
                      </div>
                    )}
                  </div>
                )}
                {post.image && !post.images && (
                  <div className="mt-4">
                    <img 
                      src={post.image} 
                      alt="게시글 이미지" 
                      className="w-full h-auto object-contain rounded-lg"
                    />
                  </div>
                )}
              </div>

              {/* 게시글 액션 */}
              <div className="px-4 pb-4">
                <div className="flex items-center space-x-6">
                  <button 
                    onClick={() => toggleLike(post.id)}
                    className="flex items-center space-x-2 text-gray-600 hover:text-red-500 transition-colors"
                  >
                    <Heart className="h-5 w-5" />
                    <span>{post.likes}</span>
                  </button>
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-blue-500 transition-colors">
                    <MessageCircle className="h-5 w-5" />
                    <span>{post.comments}</span>
                  </button>
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-green-500 transition-colors">
                    <Share className="h-5 w-5" />
                    <span>공유</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* 업로드 모달 */}
        {showUploadModal && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-lg max-w-md w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6">
                <div className="flex items-center justify-between mb-6">
                  <h2 className="text-xl font-bold text-gray-900">새 글 작성</h2>
                  <button
                    onClick={() => setShowUploadModal(false)}
                    className="text-gray-400 hover:text-gray-600"
                  >
                    ✕
                  </button>
                </div>

                <form onSubmit={handleSubmitPost} className="space-y-4">
                  {/* 작성자 정보 */}
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        작성자
                      </label>
                      <input
                        type="text"
                        value={newPost.author}
                        onChange={(e) => setNewPost({...newPost, author: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                        placeholder="이름 (선택사항)"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">
                        역할
                      </label>
                      <select
                        value={newPost.authorRole}
                        onChange={(e) => setNewPost({...newPost, authorRole: e.target.value})}
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      >
                        <option value="">역할 선택</option>
                        <option value="초등1">초등학교 1학년</option>
                        <option value="초등2">초등학교 2학년</option>
                        <option value="초등3">초등학교 3학년</option>
                        <option value="초등4">초등학교 4학년</option>
                        <option value="초등5">초등학교 5학년</option>
                        <option value="초등6">초등학교 6학년</option>
                        <option value="중등1">중학교 1학년</option>
                        <option value="중등2">중학교 2학년</option>
                        <option value="중등3">중학교 3학년</option>
                        <option value="고등1">고등학교 1학년</option>
                        <option value="고등2">고등학교 2학년</option>
                        <option value="고등3">고등학교 3학년</option>
                        <option value="학부모">학부모</option>
                        <option value="교사">교사</option>
                      </select>
                    </div>
                  </div>

                  {/* 게시글 내용 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      내용
                    </label>
                    <textarea
                      value={newPost.content}
                      onChange={(e) => setNewPost({...newPost, content: e.target.value})}
                      rows={6}
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                      placeholder="드론 코딩 경험, 드론 미션 성공담, 드론 프로그래밍 팁 등을 공유해주세요..."
                      required
                    />
                  </div>

                  {/* 이미지 업로드 */}
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      사진 첨부
                    </label>
                    <div className="space-y-3">
                      {newPost.imageFile ? (
                        <div className="relative">
                          <img 
                            src={URL.createObjectURL(newPost.imageFile)} 
                            alt="미리보기" 
                            className="w-full max-h-48 object-cover rounded-lg"
                          />
                          <button
                            type="button"
                            onClick={removeImage}
                            className="absolute top-2 right-2 bg-red-500 text-white rounded-full p-1 hover:bg-red-600 transition-colors"
                          >
                            <X className="h-4 w-4" />
                          </button>
                        </div>
                      ) : (
                        <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center">
                          <ImageIcon className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                          <p className="text-gray-500 mb-2">사진을 업로드하려면 클릭하세요</p>
                          <input
                            type="file"
                            accept="image/*"
                            onChange={handleImageUpload}
                            className="hidden"
                            id="image-upload"
                          />
                          <label
                            htmlFor="image-upload"
                            className="inline-flex items-center px-4 py-2 border border-gray-300 rounded-md shadow-sm text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 cursor-pointer transition-colors"
                          >
                            <Upload className="h-4 w-4 mr-2" />
                            사진 선택
                          </label>
                        </div>
                      )}
                    </div>
                  </div>

                  {/* 버튼 */}
                  <div className="flex space-x-3 pt-4">
                    <button
                      type="button"
                      onClick={() => setShowUploadModal(false)}
                      className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-md hover:bg-gray-50 transition-colors"
                    >
                      취소
                    </button>
                    <button
                      type="submit"
                      className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
                    >
                      게시하기
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default CodingDrone
