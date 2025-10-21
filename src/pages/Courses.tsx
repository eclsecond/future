import { Clock, Users, BookOpen, Award, CheckCircle } from 'lucide-react'

const Courses = () => {
  const courses = [
    {
      title: '중학교 공학 기초반',
      description: '중학교 공학의 기초를 탄탄히 다지는 과정입니다.',
      duration: '3개월',
      students: '8명',
      price: '월 200,000원',
      features: [
        '개념 이해 중심 수업',
        '실험을 통한 체험 학습',
        '개별 맞춤 지도',
        '정기 테스트 및 피드백'
      ],
      level: '기초',
      color: 'bg-blue-500'
    },
    {
      title: '고등학교 물리 심화반',
      description: '고등학교 물리학의 심화 내용을 다루는 과정입니다.',
      duration: '6개월',
      students: '6명',
      price: '월 300,000원',
      features: [
        '대학 수준의 물리학 개념',
        '문제 해결 능력 향상',
        '공학 올림피아드 대비',
        '개별 연구 프로젝트'
      ],
      level: '심화',
      color: 'bg-purple-500'
    },
    {
      title: '화학 실험 특화반',
      description: '화학 실험을 통한 체험적 학습 과정입니다.',
      duration: '4개월',
      students: '10명',
      price: '월 250,000원',
      features: [
        '안전한 실험 환경',
        '실험 보고서 작성법',
        '화학 원리 이해',
        '실험 설계 능력 향상'
      ],
      level: '중급',
      color: 'bg-green-500'
    },
    {
      title: '생물공학 올림피아드반',
      description: '생물공학 올림피아드 대비 전문 과정입니다.',
      duration: '8개월',
      students: '5명',
      price: '월 400,000원',
      features: [
        '올림피아드 문제 분석',
        '고급 생물공학 개념',
        '논문 읽기 및 분석',
        '개별 연구 지도'
      ],
      level: '고급',
      color: 'bg-red-500'
    }
  ]

  const schedules = [
    { time: '09:00-10:30', course: '중학교 공학 기초반', room: 'A실' },
    { time: '10:45-12:15', course: '화학 실험 특화반', room: '실험실' },
    { time: '14:00-15:30', course: '고등학교 물리 심화반', room: 'B실' },
    { time: '15:45-17:15', course: '생물공학 올림피아드반', room: 'C실' }
  ]

  return (
    <div>
      {/* 히어로 섹션 */}
      <section className="bg-gradient-to-br from-primary-600 to-primary-800 text-white">
        <div className="container-max section-padding">
          <div className="max-w-4xl mx-auto text-center">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              전문적인 공학 교육 과정
            </h1>
            <p className="text-xl md:text-2xl text-primary-100">
              체계적인 커리큘럼으로 공학의 기초부터 심화까지 완벽하게 마스터하세요
            </p>
          </div>
        </div>
      </section>

      {/* 강의 과정 */}
      <section className="section-padding bg-white">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              강의 과정 안내
            </h2>
            <p className="text-xl text-gray-600">
              각자의 수준과 목표에 맞는 맞춤형 교육 과정을 제공합니다
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {courses.map((course, index) => (
              <div key={index} className="bg-white rounded-lg shadow-lg overflow-hidden border border-gray-200">
                <div className={`${course.color} text-white p-6`}>
                  <div className="flex justify-between items-start mb-4">
                    <h3 className="text-xl font-bold">{course.title}</h3>
                    <span className="bg-white bg-opacity-20 px-3 py-1 rounded-full text-sm">
                      {course.level}
                    </span>
                  </div>
                  <p className="text-white text-opacity-90">{course.description}</p>
                </div>
                
                <div className="p-6">
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="flex items-center text-gray-600">
                      <Clock className="h-5 w-5 mr-2 text-primary-600" />
                      <span>{course.duration}</span>
                    </div>
                    <div className="flex items-center text-gray-600">
                      <Users className="h-5 w-5 mr-2 text-primary-600" />
                      <span>{course.students}</span>
                    </div>
                  </div>
                  
                  <div className="mb-6">
                    <h4 className="font-semibold text-gray-900 mb-3">강의 특징</h4>
                    <ul className="space-y-2">
                      {course.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center text-gray-600">
                          <CheckCircle className="h-4 w-4 mr-2 text-green-500" />
                          <span>{feature}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  
                  <div className="flex justify-between items-center">
                    <span className="text-2xl font-bold text-primary-600">{course.price}</span>
                    <button className="btn-primary">
                      상세보기
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 시간표 */}
      <section className="section-padding bg-gray-50">
        <div className="container-max">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
              주간 시간표
            </h2>
            <p className="text-xl text-gray-600">
              체계적인 시간 관리로 효율적인 학습을 도와드립니다
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-primary-600 text-white">
                  <tr>
                    <th className="px-6 py-4 text-left">시간</th>
                    <th className="px-6 py-4 text-left">강의명</th>
                    <th className="px-6 py-4 text-left">강의실</th>
                    <th className="px-6 py-4 text-left">상태</th>
                  </tr>
                </thead>
                <tbody>
                  {schedules.map((schedule, index) => (
                    <tr key={index} className="border-b border-gray-200 hover:bg-gray-50">
                      <td className="px-6 py-4 font-medium text-gray-900">{schedule.time}</td>
                      <td className="px-6 py-4 text-gray-600">{schedule.course}</td>
                      <td className="px-6 py-4 text-gray-600">{schedule.room}</td>
                      <td className="px-6 py-4">
                        <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm">
                          모집중
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* 등록 안내 */}
      <section className="section-padding bg-white">
        <div className="container-max text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            수강 신청 안내
          </h2>
          <p className="text-xl text-gray-600 mb-8">
            관심 있는 강의가 있으시다면 언제든지 문의해 주세요
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <BookOpen className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">1. 강의 선택</h3>
              <p className="text-gray-600">자신의 수준과 목표에 맞는 강의를 선택하세요</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <Users className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">2. 상담 신청</h3>
              <p className="text-gray-600">전화 또는 온라인으로 상담을 신청하세요</p>
            </div>
            <div className="text-center p-6 bg-gray-50 rounded-lg">
              <Award className="h-12 w-12 text-primary-600 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-900 mb-2">3. 수강 등록</h3>
              <p className="text-gray-600">상담 후 수강을 등록하고 학습을 시작하세요</p>
            </div>
          </div>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a href="/contact" className="btn-primary">
              상담 신청하기
            </a>
            <a href="tel:02-1234-5678" className="btn-secondary">
              전화 문의: 02-1234-5678
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Courses
