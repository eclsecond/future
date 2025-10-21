import { useState } from 'react'
import { Link } from 'react-router-dom'
import { ArrowLeft, User, Phone, Mail, GraduationCap } from 'lucide-react'

const Signup = () => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    grade: ''
  })

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // 회원가입 처리 로직
    console.log('회원가입 데이터:', formData)
    alert('회원가입이 완료되었습니다!')
  }

  const grades = [
    { value: '', label: '학년을 선택해주세요' },
    { value: '초등1', label: '초등학교 1학년' },
    { value: '초등2', label: '초등학교 2학년' },
    { value: '초등3', label: '초등학교 3학년' },
    { value: '초등4', label: '초등학교 4학년' },
    { value: '초등5', label: '초등학교 5학년' },
    { value: '초등6', label: '초등학교 6학년' },
    { value: '중등1', label: '중학교 1학년' },
    { value: '중등2', label: '중학교 2학년' },
    { value: '중등3', label: '중학교 3학년' },
    { value: '고등1', label: '고등학교 1학년' },
    { value: '고등2', label: '고등학교 2학년' },
    { value: '고등3', label: '고등학교 3학년' },
    { value: '학부모', label: '학부모' },
    { value: '교사', label: '교사' }
  ]

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="container-max">
        <div className="max-w-md mx-auto">
          {/* 뒤로가기 버튼 */}
          <Link 
            to="/" 
            className="inline-flex items-center text-gray-600 hover:text-primary-600 mb-8"
          >
            <ArrowLeft className="h-5 w-5 mr-2" />
            홈으로 돌아가기
          </Link>

          {/* 회원가입 폼 */}
          <div className="bg-white rounded-lg shadow-lg p-8">
            <div className="text-center mb-8">
              <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-primary-100 mb-4">
                <GraduationCap className="h-8 w-8 text-primary-600" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">회원가입</h1>
              <p className="text-gray-600 mt-2">미래공학자학원에 오신 것을 환영합니다</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              {/* 이름 */}
              <div>
                <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                  <User className="h-4 w-4 inline mr-1" />
                  이름
                </label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  required
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                  placeholder="이름을 입력해주세요"
                />
              </div>

              {/* 연락처 */}
              <div>
                <label htmlFor="phone" className="block text-sm font-medium text-gray-700 mb-2">
                  <Phone className="h-4 w-4 inline mr-1" />
                  연락처
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  required
                  value={formData.phone}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                  placeholder="연락처를 입력해주세요 (예: 010-1234-5678)"
                />
              </div>

              {/* 이메일 */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                  <Mail className="h-4 w-4 inline mr-1" />
                  이메일
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                  placeholder="이메일을 입력해주세요"
                />
              </div>

              {/* 학년 */}
              <div>
                <label htmlFor="grade" className="block text-sm font-medium text-gray-700 mb-2">
                  <GraduationCap className="h-4 w-4 inline mr-1" />
                  학년
                </label>
                <select
                  id="grade"
                  name="grade"
                  required
                  value={formData.grade}
                  onChange={handleInputChange}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500 focus:border-primary-500 transition-colors"
                >
                  {grades.map((grade) => (
                    <option key={grade.value} value={grade.value}>
                      {grade.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* 제출 버튼 */}
              <button
                type="submit"
                className="w-full bg-primary-600 text-white py-3 px-4 rounded-lg font-medium hover:bg-primary-700 focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 transition-colors"
              >
                회원가입 완료
              </button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-sm text-gray-600">
                이미 계정이 있으신가요?{' '}
                <Link to="/" className="text-primary-600 hover:text-primary-700 font-medium">
                  로그인하기
                </Link>
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Signup
