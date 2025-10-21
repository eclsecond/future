import { ArrowRight, Users, BookOpen, Award } from 'lucide-react'
import { Link } from 'react-router-dom'

const Home = () => {
  const features = [
    {
      icon: <Users className="h-8 w-8 text-primary-600" />,
      title: '소규모 클래스',
      description: '개인별 맞춤 지도로 효과적인 학습'
    },
    {
      icon: <BookOpen className="h-8 w-8 text-primary-600" />,
      title: '체계적 커리큘럼',
      description: '단계별 학습으로 탄탄한 기초 다지기'
    },
    {
      icon: <Award className="h-8 w-8 text-primary-600" />,
      title: '경험 많은 강사진',
      description: '공학 교육 전문가들의 체계적인 지도'
    }
  ]


  return (
    <div>
      {/* 히어로 섹션 */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container-max section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-6xl font-bold mb-6">
              공학의 미래를 함께 만들어가세요
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-primary-100">
              체계적인 커리큘럼과 전문 강사진으로 최고의 공학 교육을 제공합니다
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/courses" className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-6 rounded-lg transition-colors duration-200 inline-flex items-center">
                강의 안내 보기
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
              <Link to="/contact" className="btn-secondary border-white text-white hover:bg-white hover:text-primary-600">
                무료 상담 신청
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 특징 섹션 */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              왜 미래공학자학원인가요?
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              공학 교육의 전문성과 체계적인 커리큘럼으로 학생들의 꿈을 실현시킵니다
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-6 rounded-lg hover:shadow-lg transition-shadow">
                <div className="flex justify-center mb-4">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-3">
                  {feature.title}
                </h3>
                <p className="text-gray-600">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 동영상 섹션 */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              2024 G PRC 글로벌 본선 스케치
            </h2>
            <p className="text-xl text-gray-600">
              미래공학자학원 학생들의 글로벌 무대 도전기
            </p>
          </div>
          
          <div className="max-w-6xl mx-auto">
            <div className="relative bg-black rounded-lg overflow-hidden shadow-2xl">
              <video 
                className="w-full h-auto"
                controls
                autoPlay
                muted
                loop
                playsInline
                poster="/images/teachers/2024 G PRC 글로벌 본선 스케치.mp4"
                style={{ aspectRatio: '16/9' }}
              >
                <source src="/images/teachers/2024 G PRC 글로벌 본선 스케치.mp4" type="video/mp4" />
                <p className="text-white p-8 text-center">
                  브라우저가 비디오를 지원하지 않습니다. 
                  <a href="/images/teachers/2024 G PRC 글로벌 본선 스케치.mp4" className="text-blue-400 underline">
                    여기를 클릭하여 다운로드하세요
                  </a>
                </p>
              </video>
            </div>
            
            <div className="mt-8 text-center">
              <p className="text-lg text-gray-600 mb-4">
                세계적인 공학 경진대회에서 우리 학생들이 보여준 뛰어난 실력과 열정을 확인해보세요
              </p>
              <div className="flex flex-wrap justify-center gap-4 text-sm text-gray-500">
                <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full">글로벌 경진대회</span>
                <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full">국제 무대</span>
                <span className="bg-primary-100 text-primary-700 px-3 py-1 rounded-full">우수 성과</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA 섹션 */}
      <section className="section-padding bg-primary-600 text-white">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">
            지금 시작하세요!
          </h2>
          <p className="text-xl mb-8 text-primary-100">
            무료 상담을 통해 맞춤형 학습 계획을 세워보세요
          </p>
          <Link to="/contact" className="bg-white text-primary-600 hover:bg-gray-100 font-medium py-3 px-6 rounded-lg transition-colors duration-200 inline-flex items-center">
            무료 상담 신청하기
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
