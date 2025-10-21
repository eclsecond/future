import { BookOpen, Calculator, Brain, Star, ArrowRight, Users, Clock, Award } from 'lucide-react'

interface Course {
  id: string
  title: string
  level: string
  description: string
  duration: string
  students: number
  difficulty: number
  features: string[]
  color: string
  icon: React.ReactNode
}

const Math = () => {
  const courses: Course[] = [
    {
      id: 'gifted',
      title: '초등영재반',
      level: 'Gifted',
      description: '수학 영재를 위한 특별 과정으로, 창의적 사고력과 문제 해결 능력을 극대화합니다.',
      duration: '개별지도',
      students: 5,
      difficulty: 4,
      features: [
        '올림피아드 문제',
        '최상위 수학',
        '씨메스 수학',
        '해결의 법칙',
        '에이급 수학'
      ],
      color: 'from-yellow-400 to-orange-500',
      icon: <Award className="h-8 w-8" />
    },
    {
      id: 'beginner',
      title: '초급 과정',
      level: 'Beginner',
      description: '수학의 기초를 탄탄히 다지는 과정입니다. 기본 연산과 반복에 중점인 과정입니다.',
      duration: '주5일(1시간) 주말보충',
      students: 20,
      difficulty: 1,
      features: [
        '교과서',
        '개념+유형',
        '개념원리',
        '베이직쎈',
        '라이트쎈'
      ],
      color: 'from-green-400 to-blue-500',
      icon: <Calculator className="h-8 w-8" />
    },
    {
      id: 'intermediate',
      title: '중급 과정',
      level: 'Intermediate',
      description: '수학적 개념을 확장하고 응용 문제 해결 능력을 기르는 과정입니다.',
      duration: '주3일(2시간)',
      students: 20,
      difficulty: 2,
      features: [
        '개념원리',
        '쎈B',
        '쎈',
        '정석기초',
        '기출모음',
      ],
      color: 'from-blue-400 to-purple-500',
      icon: <Brain className="h-8 w-8" />
    },
    {
      id: 'advanced',
      title: '고급 과정',
      level: 'Advanced',
      description: '고등 수학의 핵심 개념을 다루며 증명위주로 수학적 사고의 깊이를 더하는 과정입니다.',
      duration: '주3일(2시간)',
      students: 10,
      difficulty: 3,
      features: [
        '쎈C',
        '일품',
        '마플',
        '정석',
        '블랙라벨'
      ],
      color: 'from-purple-400 to-pink-500',
      icon: <Star className="h-8 w-8" />
    },
    {
      id: 'suneung',
      title: '수능대비반',
      level: 'Suneung',
      description: '대학수학능력시험을 위한 집중 과정으로, 체계적인 문제 풀이와 실전 대비를 합니다.',
      duration: '주3일(3시간) 집중반',
      students: 5,
      difficulty: 4,
      features: [
        '자이스토리',
        '마더텅',
        'EBS수능특강',
        'EBS수능완성',
        '기출 모의고사'
      ],
      color: 'from-red-400 to-pink-500',
      icon: <BookOpen className="h-8 w-8" />
    }
  ]

  const getDifficultyStars = (difficulty: number) => {
    return Array.from({ length: 5 }, (_, i) => (
      <Star 
        key={i} 
        className={`h-4 w-4 ${i < difficulty ? 'text-yellow-400 fill-current' : 'text-gray-300'}`} 
      />
    ))
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-max py-8">
        {/* 헤더 */}
        <div className="text-center mb-12">
          <div className="flex items-center justify-center space-x-3 mb-4">
            <div className="p-3 bg-blue-100 rounded-full">
              <BookOpen className="h-8 w-8 text-blue-600" />
            </div>
            <h1 className="text-4xl font-bold text-gray-900">수학 과정</h1>
          </div>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            단계별 수학 학습 과정을 통해 수학적 사고력을 기르고 문제 해결 능력을 향상시켜보세요
          </p>
        </div>

        {/* 과정 카드들 */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 max-w-7xl mx-auto">
          {courses.map((course) => (
            <div key={course.id} className="bg-white rounded-2xl shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2">
              {/* 카드 헤더 */}
              <div className={`h-32 bg-gradient-to-r ${course.color} p-6 relative`}>
                <div className="flex items-center justify-between">
                  <div className="text-white">
                    <h3 className="text-2xl font-bold mb-1">{course.title}</h3>
                    <p className="text-white/90 font-medium">{course.level}</p>
                  </div>
                  <div className="text-white/80">
                    {course.icon}
                  </div>
                </div>
                <div className="absolute bottom-4 right-6">
                  <div className="flex space-x-1">
                    {getDifficultyStars(course.difficulty)}
                  </div>
                </div>
              </div>

              {/* 카드 내용 */}
              <div className="p-6">
                <p className="text-gray-600 mb-6 leading-relaxed">
                  {course.description}
                </p>

                {/* 과정 정보 */}
                <div className="space-y-3 mb-6">
                  <div className="flex items-center space-x-3 text-gray-600">
                    <Clock className="h-5 w-5 text-blue-500" />
                    <span className="font-medium">수업시간: {course.duration}</span>
                  </div>
                  <div className="flex items-center space-x-3 text-gray-600">
                    <Users className="h-5 w-5 text-green-500" />
                    <span className="font-medium">수강생: {course.students}명</span>
                  </div>
                </div>

                {/* 특징 목록 */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-3">주요 교재</h4>
                  <ul className="space-y-2">
                    {course.features.map((feature, index) => (
                      <li key={index} className="flex items-start space-x-2 text-sm text-gray-600">
                        <Award className="h-4 w-4 text-blue-500 mt-0.5 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* 수강하기 버튼 */}
                <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-lg font-semibold hover:from-blue-700 hover:to-purple-700 transition-all duration-300 flex items-center justify-center space-x-2 group">
                  <span>수강하기</span>
                  <ArrowRight className="h-5 w-5 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* 추가 정보 섹션 */}
        <div className="mt-16 text-center">
          <div className="bg-white rounded-2xl shadow-lg p-8 max-w-4xl mx-auto">
            <h2 className="text-2xl font-bold text-gray-900 mb-4">수학 과정 안내</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-left">
              <div className="text-center">
                <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <BookOpen className="h-8 w-8 text-blue-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">체계적 학습</h3>
                <p className="text-gray-600 text-sm">단계별 커리큘럼으로 기초부터 고급까지 체계적으로 학습합니다.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Users className="h-8 w-8 text-green-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">전문 강사진</h3>
                <p className="text-gray-600 text-sm">경험이 풍부한 수학 전문 강사들이 직접 지도합니다.</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Award className="h-8 w-8 text-purple-600" />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">성취감</h3>
                <p className="text-gray-600 text-sm">단계별 성취를 통해 수학에 대한 자신감을 기릅니다.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Math
