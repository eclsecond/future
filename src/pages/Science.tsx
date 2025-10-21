import { useState, useEffect } from 'react'
import { Plus, Heart, MessageCircle, Share, Microscope, Upload, Image as ImageIcon, X, FlaskConical } from 'lucide-react'

interface Post {
  id: number
  author: string
  authorRole: string
  content: string
  image?: string
  likes: number
  comments: number
  timestamp: string
}

const Science = () => {
  const [showUploadModal, setShowUploadModal] = useState(false)
  
  // 기본 샘플 데이터
  const defaultPosts: Post[] = [
    {
      id: 1,
      author: "화학 박사님",
      authorRole: "교사",
      content: "오늘은 화학 반응 실험을 해봤어요! 🧪✨\n\n산과 염기의 중화 반응을 직접 관찰했는데 정말 신기했어요. 페놀프탈레인 용액이 색깔이 변하는 모습을 보니 화학의 신비로움이 느껴졌어요!",
      likes: 41,
      comments: 18,
      timestamp: "1시간 전"
    },
    {
      id: 2,
      author: "물리학생",
      authorRole: "고등2",
      content: "전자기 유도 실험을 해봤는데 정말 놀라워요! ⚡\n\n자석을 코일에 가까이 가져가니까 전류가 흐르기 시작했어요. 패러데이의 법칙이 이렇게 직접적으로 보일 줄 몰랐어요. 과학은 정말 신기해요!",
      likes: 35,
      comments: 12,
      timestamp: "3시간 전"
    },
    {
      id: 3,
      author: "생물학부모",
      authorRole: "학부모",
      content: "아이가 집에서 식물 키우기 실험을 하고 있어요! 🌱\n\n햇빛의 양에 따라 식물의 성장이 달라진다는 걸 직접 확인하고 있네요. 매일 측정하고 기록하는 모습이 정말 대견해요.",
      likes: 27,
      comments: 9,
      timestamp: "6시간 전"
    },
    {
      id: 4,
      author: "지구과학자",
      authorRole: "중등3",
      content: "화산 폭발 실험을 해봤어요! 🌋\n\n베이킹소다와 식초를 섞어서 화산을 만들어봤는데, 진짜 화산처럼 거품이 솟아나와서 정말 신기했어요. 과학 실험은 언제나 재미있어요!",
      likes: 48,
      comments: 21,
      timestamp: "1일 전"
    },
    {
      id: 5,
      author: "천체관측사",
      authorRole: "교사",
      content: "달 관측을 통해 천체의 움직임을 배워봤어요! 🌙\n\n망원경으로 달의 표면을 직접 관찰했는데, 크레이터와 바다를 명확하게 볼 수 있었어요. 우주의 신비로움이 느껴지는 순간이었어요.",
      likes: 56,
      comments: 24,
      timestamp: "2일 전"
    },
    {
      id: 6,
      author: "환경보호자",
      authorRole: "고등1",
      content: "환경 오염에 대한 실험을 해봤어요! 🌍\n\n물의 pH 수치를 측정해보니 정말 많은 곳에서 산성화가 일어나고 있더라고요. 환경 보호의 중요성을 다시 한번 깨달았어요.",
      likes: 39,
      comments: 16,
      timestamp: "3일 전"
    }
  ]

  // localStorage에서 게시글 불러오기
  const loadPosts = (): Post[] => {
    try {
      const savedPosts = localStorage.getItem('sciencePosts')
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
      localStorage.setItem('sciencePosts', JSON.stringify(postsToSave))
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
            <div className="p-3 bg-orange-100 rounded-full relative">
              <Microscope className="h-8 w-8 text-orange-600" />
              <FlaskConical className="h-4 w-4 text-orange-500 absolute -top-1 -right-1" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">과학 게시판</h1>
              <p className="text-gray-600">과학 실험과 탐구 경험을 공유해보세요</p>
            </div>
          </div>
          
          {/* 업로드 버튼 */}
          <button
            onClick={() => setShowUploadModal(true)}
            className="flex items-center space-x-2 bg-orange-600 text-white px-6 py-3 rounded-lg hover:bg-orange-700 transition-colors"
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
                  <div className="w-10 h-10 bg-gradient-to-r from-orange-500 to-red-600 rounded-full flex items-center justify-center">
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
                {post.image && (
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
                  <button className="flex items-center space-x-2 text-gray-600 hover:text-orange-500 transition-colors">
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
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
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
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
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
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
                      placeholder="과학 실험, 관찰 결과, 탐구 경험, 과학적 발견 등을 공유해주세요..."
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
                      className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-md hover:bg-orange-700 transition-colors"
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

export default Science
