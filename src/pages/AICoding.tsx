import { useState, useEffect } from 'react'
import { Plus, Heart, MessageCircle, Share, Code, Upload, Image as ImageIcon, X, Sparkles } from 'lucide-react'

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

const AICoding = () => {
  const [showUploadModal, setShowUploadModal] = useState(false)
  
  // 기본 샘플 데이터
  const defaultPosts: Post[] = [
    {
      id: 1,
      author: "말랑말랑 로봇",
      authorRole: "AI로봇",
      content: "안녕하세요! 말랑말랑 로봇입니다! 🤖✨\n\nAI와 함께 코딩을 배우는 재미있는 시간을 보내고 있어요. 여러분도 AI 코딩 도구를 활용해보세요!\n\n여러 모습으로 인사드려요! 😊",
      images: ["/말랑말랑1.jpg", "/말랑말랑2.jpg", "/말랑말랑3.jpg", "/말랑말랑4.jpg", "/말랑말랑5.jpg", "/말랑말랑6.jpg", "/말랑말랑8.jpg", "/말랑말랑9.jpg"],
      likes: 78,
      comments: 35,
      timestamp: "방금 전"
    },
    {
      id: 2,
      author: "AI코딩 마스터",
      authorRole: "교사",
      content: "ChatGPT와 함께 파이썬 코딩을 배워봅시다! 🐍✨\n\n오늘은 간단한 계산기 프로그램을 만들어봤어요. AI가 코드를 설명해주니까 정말 이해하기 쉬워요!",
      likes: 45,
      comments: 22,
      timestamp: "30분 전"
    },
    {
      id: 3,
      author: "김학생",
      authorRole: "중등3",
      content: "코플릿(CoPilot)으로 게임을 만들어봤는데 신기해요! 🎮\n\nAI가 자동으로 코드를 완성해주니까 코딩이 훨씬 재미있어졌어요. 특히 반복문과 조건문을 잘 알려줘요.",
      likes: 38,
      comments: 16,
      timestamp: "2시간 전"
    },
    {
      id: 4,
      author: "박학부모",
      authorRole: "학부모",
      content: "아이가 AI 코딩 도구를 사용해서 웹사이트를 만들어봤어요! 🌐\n\nClaude AI가 HTML, CSS, JavaScript를 차근차근 설명해주니까 아이가 정말 재미있어했어요. 추천해요!",
      likes: 29,
      comments: 14,
      timestamp: "5시간 전"
    },
    {
      id: 5,
      author: "이학생",
      authorRole: "고등2",
      content: "GitHub Copilot으로 알고리즘 문제를 풀어봤어요! 🧮\n\nAI가 코드 힌트를 주니까 생각하지 못한 방법들을 배울 수 있어요. 특히 정렬 알고리즘 부분이 인상적이었어요.",
      likes: 52,
      comments: 28,
      timestamp: "1일 전"
    },
    {
      id: 6,
      author: "최선생님",
      authorRole: "교사",
      content: "AI 코딩 교육의 미래에 대해 생각해봅니다 💭\n\nAI가 발전하면서 코딩 교육도 변화하고 있어요. 단순 암기가 아닌 창의적 사고력과 문제 해결 능력을 키우는 방향으로 가야 할 것 같아요.",
      likes: 67,
      comments: 35,
      timestamp: "2일 전"
    }
  ]

  // localStorage에서 게시글 불러오기
  const loadPosts = (): Post[] => {
    try {
      const savedPosts = localStorage.getItem('aiCodingPosts')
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
      localStorage.setItem('aiCodingPosts', JSON.stringify(postsToSave))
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
            <div className="p-3 bg-purple-100 rounded-full relative">
              <Code className="h-8 w-8 text-purple-600" />
              <Sparkles className="h-4 w-4 text-purple-500 absolute -top-1 -right-1" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">AI코딩로봇</h1>
              <p className="text-gray-600">AI와 함께하는 코딩 학습을 공유해보세요</p>
            </div>
          </div>
          
          {/* 업로드 버튼 */}
          <button
            onClick={() => setShowUploadModal(true)}
            className="flex items-center space-x-2 bg-purple-600 text-white px-6 py-3 rounded-lg hover:bg-purple-700 transition-colors"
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
                  <div className="w-10 h-10 bg-gradient-to-r from-purple-500 to-pink-600 rounded-full flex items-center justify-center">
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
                        className="w-full max-h-96 object-cover rounded-lg"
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
                      className="w-full max-h-96 object-cover rounded-lg"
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
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-purple-500 transition-colors">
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
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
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
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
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
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                      placeholder="AI 코딩 도구 사용 경험, 코딩 학습 팁, AI와 함께한 프로젝트 등을 공유해주세요..."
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
                      className="flex-1 px-4 py-2 bg-purple-600 text-white rounded-md hover:bg-purple-700 transition-colors"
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

export default AICoding
