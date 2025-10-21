import { Users, Target, Award, BookOpen } from 'lucide-react'

const About = () => {
  const stats = [
    { number: '50명', label: '학생 정원' },
    { number: '10명', label: '코딩대회 준비반' },
    { number: '10명', label: '로봇대회 준비반' },
    { number: '10명', label: '올림피아드 준비반' }
  ]

  const values = [
    {
      icon: <Target className="h-8 w-8 text-primary-600" />,
      title: '목표 지향적 교육',
      description: '각 학생의 목표에 맞는 맞춤형 교육을 제공합니다.'
    },
    {
      icon: <Users className="h-8 w-8 text-primary-600" />,
      title: '개별 맞춤 지도',
      description: '소규모 클래스로 개인별 특성을 고려한 지도를 합니다.'
    },
    {
      icon: <Award className="h-8 w-8 text-primary-600" />,
      title: '전문성과 경험',
      description: '공학 교육 전문가들의 풍부한 경험과 노하우를 전수합니다.'
    },
    {
      icon: <BookOpen className="h-8 w-8 text-primary-600" />,
      title: '체계적 커리큘럼',
      description: '단계별 학습으로 탄탄한 기초를 다집니다.'
    }
  ]

  return (
    <div>
      {/* 히어로 섹션 */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container-max section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              미래공학자학원을 소개합니다
            </h1>
            <p className="text-xl md:text-2xl text-primary-100">
              15년간의 교육 경험으로 공학 꿈나무들을 함께 키워갑니다
            </p>
          </div>
        </div>
      </section>

      {/* 학원 소개 */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                이공계 교육의 새로운 패러다임
              </h2>
              <p className="text-lg text-gray-600 mb-6">
                다양한 교육기관에서 학생들을 교육하면서 이론에만 집중해 단순한 지식 전달
                위주의 교육커리큘럼의 문제점을 경험했습니다. 미래공학자학원은 이론과 경험을
                균형있게 립 이래 15년간 공학 교육의 전문성을 바탕으로 
                수많은 학생들의 꿈을 실현시켜 왔습니다. 단순한 지식 전달이 아닌, 
                공학적 사고력과 창의력을 기르는 교육을 추구합니다.
              </p>
              <p className="text-lg text-gray-600">
                우리는 각 학생의 개별적 특성과 목표를 존중하며, 체계적인 커리큘럼과 
                경험 많은 강사진을 통해 최고의 교육 서비스를 제공합니다.
              </p>
            </div>
            <div className="bg-gray-100 rounded-lg p-8">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">학생 구성</h3>
              <div className="grid grid-cols-2 gap-6">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-3xl font-bold text-primary-600 mb-2">
                      {stat.number}
                    </div>
                    <div className="text-gray-600">{stat.label}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 교육 철학 */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              우리의 교육 철학
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              공학 교육의 본질을 이해하고 학생들의 잠재력을 최대한 발휘할 수 있도록 돕습니다
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div key={index} className="text-center p-6 bg-white rounded-lg shadow-md">
                <div className="flex justify-center mb-4">
                  {value.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 강사진 소개 */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              전문 강사진
            </h2>
            <p className="text-xl text-gray-600">
              공학 교육 전문가들의 체계적인 지도
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-32 h-32 rounded-full mx-auto mb-4 overflow-hidden border-4 border-primary-200 shadow-lg">
                <img 
                  src="/images/teachers/주현돈원장.jpg" 
                  alt="주현돈 원장" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">주현돈 원장</h3>
              <p className="text-primary-600 mb-2">수학/로봇</p>
              <p className="text-gray-600">
                15년간 국제중/과학고/자사고 학생들을 열정적으로 지도한 강사입니다.
              </p>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 rounded-full mx-auto mb-4 overflow-hidden border-4 border-primary-200 shadow-lg">
                <img 
                  src="/images/teachers/김준형부원장.jpeg" 
                  alt="김준형 부원장" 
                  className="w-full h-full object-cover"
                />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">김준형 부원장</h3>
              <p className="text-primary-600 mb-2">코딩/로봇</p>
              <p className="text-gray-600">
                15년간 AI로봇을 지도한 전문 SW코딩로봇 교원강사이며 AI로봇대회 심사위원입니다.
              </p>
            </div>
            <div className="text-center">
              <div className="w-32 h-32 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
                <span className="text-gray-400 text-sm">사진 준비중</span>
              </div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">추가 강사진</h3>
              <p className="text-primary-600 mb-2">전문 과목</p>
              <p className="text-gray-600">
                각 분야의 전문가들이 체계적이고 이해하기 쉬운 수업을 제공합니다.
              </p>
            </div>
          </div>
        </div>
      </section>

    </div>
  )
}

export default About
