import { useState, useEffect } from 'react'
import { Plus, Heart, MessageCircle, Share, Bot, Upload, Image as ImageIcon, X } from 'lucide-react'

interface Post {
  id: number
  author: string
  authorRole: string
  content: string
  image?: string
  video?: string
  likes: number
  comments: number
  timestamp: string
}

const Robot = () => {
  const [showUploadModal, setShowUploadModal] = useState(false)
  
  // 기본 샘플 데이터
  const defaultPosts: Post[] = [
    {
      id: 1,
      author: "주현돈",
      authorRole: "교사",
      content: "프로보 1단계 기초 로봇 과정입니다! 🤖\n\n포스터로 전체 과정을 확인하고, 영상으로 자세한 학습 내용을 확인해보세요.",
      image: "/images/teachers/커넥트_테크닉_포스터/220113_테크닉LV1_포스터.jpg",
      video: "/프로보 1단계 전체 로봇 영상입니다.mp4",
      likes: 45,
      comments: 23,
      timestamp: "1시간 전"
    },
    {
      id: 2,
      author: "주현돈",
      authorRole: "교사",
      content: "익사이팅 설명회 영상입니다! 🎯\n\n로봇 과학의 재미와 중요성에 대해 자세히 설명하는 설명회 영상을 확인해보세요.",
      video: "/익사이팅 설명회.mp4",
      likes: 38,
      comments: 15,
      timestamp: "2시간 전"
    },
    {
      id: 3,
      author: "이학생",
      authorRole: "중등2",
      content: "드론 조종 실습을 해봤는데 너무 신기해요! ✈️\n\n처음에는 어려웠지만 선생님께서 도와주셔서 이제 혼자서도 날릴 수 있어요.",
      likes: 25,
      comments: 6,
      timestamp: "5시간 전"
    },
    {
      id: 4,
      author: "박엄마",
      authorRole: "학부모",
      content: "아이가 집에서 로봇 만들기 키트를 가지고 놀고 있는데, 어떤 키트를 더 사줘야 할까요? 🧩\n\n현재는 기본적인 레고 로봇 키트를 가지고 있어요.",
      likes: 19,
      comments: 12,
      timestamp: "6시간 전"
    },
    {
      id: 5,
      author: "최학생",
      authorRole: "고등1",
      content: "Arduino로 간단한 LED 조명 제어기를 만들어봤어요! 💡\n\n코딩이 처음이었는데 생각보다 재미있네요. 다음에는 모터도 제어해보고 싶어요.",
      likes: 45,
      comments: 23,
      timestamp: "1일 전"
    }
  ]

  // localStorage에서 게시글 불러오기
  const loadPosts = (): Post[] => {
    try {
      const savedPosts = localStorage.getItem('robotPosts')
      if (savedPosts) {
        const parsedPosts = JSON.parse(savedPosts)
        // ID 중복 체크 및 수정
        const uniquePosts = parsedPosts.map((post: Post, index: number) => ({
          ...post,
          id: index + 1
        }))
        return uniquePosts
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
      localStorage.setItem('robotPosts', JSON.stringify(postsToSave))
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
            <div className="p-3 bg-green-100 rounded-full">
              <Bot className="h-8 w-8 text-green-600" />
            </div>
            <div>
              <h1 className="text-3xl font-bold text-gray-900">로봇 게시판</h1>
              <p className="text-gray-600">로봇, 드론, 프로그래밍을 공유해보세요</p>
            </div>
          </div>
          
          {/* 버튼들 */}
          <div className="flex space-x-3">
            <button
              onClick={() => {
                localStorage.removeItem('robotPosts')
                setPosts(defaultPosts)
                alert('게시글이 초기화되었습니다!')
              }}
              className="flex items-center space-x-2 bg-gray-600 text-white px-4 py-3 rounded-lg hover:bg-gray-700 transition-colors"
            >
              <span>초기화</span>
            </button>
            <button
              onClick={() => setShowUploadModal(true)}
              className="flex items-center space-x-2 bg-green-600 text-white px-6 py-3 rounded-lg hover:bg-green-700 transition-colors"
            >
              <Plus className="h-5 w-5" />
              <span>글쓰기</span>
            </button>
          </div>
        </div>

        {/* 게시글 목록 */}
        <div className="max-w-2xl mx-auto space-y-6">
          {posts.map((post) => (
            <div key={post.id} className="bg-white rounded-lg shadow-lg overflow-hidden">
              {/* 게시글 헤더 */}
              <div className="p-4 border-b border-gray-100">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-r from-green-500 to-blue-600 rounded-full flex items-center justify-center">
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
                {(post.image || post.video) && (
                  <div className="mt-4 space-y-4">
                    {post.image && (
                      <div>
                        <img 
                          src={post.image} 
                          alt="게시글 이미지" 
                          className="w-full h-auto rounded-lg"
                          style={{ maxHeight: '600px', objectFit: 'contain' }}
                        />
                      </div>
                    )}
                    {post.video && (
                      <div>
                        <video 
                          controls
                          preload="metadata"
                          className="w-full h-auto rounded-lg"
                          style={{ maxHeight: '600px', objectFit: 'contain' }}
                          onError={(e) => {
                            console.error('비디오 로드 실패:', post.video, e);
                          }}
                          onLoadStart={() => {
                            console.log('비디오 로드 시작:', post.video);
                          }}
                        >
                          <source src={post.video} type="video/mp4" />
                          <p className="text-red-500 p-4">
                            비디오를 로드할 수 없습니다. 파일 경로: {post.video}
                            <br />
                            <a href={post.video} className="text-blue-500 underline" target="_blank" rel="noopener noreferrer">
                              여기를 클릭하여 직접 다운로드하세요
                            </a>
                          </p>
                        </video>
                      </div>
                    )}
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
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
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
                        className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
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
                      className="w-full px-3 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-green-500 focus:border-green-500"
                      placeholder="로봇, 드론, 프로그래밍 관련 내용을 작성해주세요..."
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
                      className="flex-1 px-4 py-2 bg-green-600 text-white rounded-md hover:bg-green-700 transition-colors"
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

export default Robot
