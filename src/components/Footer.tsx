import { useState } from 'react'
import { GraduationCap, Phone, Mail, MapPin, Send, CheckCircle } from 'lucide-react'
import { subscribeNewsletter } from '../firebase/services'

const Footer = () => {
  const [email, setEmail] = useState('')
  const [isSubscribed, setIsSubscribed] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [error, setError] = useState('')

  const handleNewsletterSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!email) return

    setIsLoading(true)
    setError('')

    try {
      await subscribeNewsletter(email)
      setIsSubscribed(true)
      setEmail('')
    } catch (error) {
      console.error('뉴스레터 구독 중 오류:', error)
      setError('구독 중 오류가 발생했습니다. 다시 시도해 주세요.')
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <footer className="bg-gray-900 text-white">
      <div className="container-max section-padding">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          {/* 학원 정보 */}
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center space-x-2 mb-4">
              <GraduationCap className="h-8 w-8 text-primary-400" />
              <span className="text-xl font-bold">미래공학자교육센터</span>
            </div>
            <p className="text-gray-300 mb-6 max-w-md">
              공학의 미래를 함께 만들어가는 전문 교육기관입니다. 
              체계적인 커리큘럼과 경험 많은 강사진으로 최고의 교육을 제공합니다.
            </p>
            <div className="space-y-2">
              <div className="flex items-center space-x-3">
                <Phone className="h-5 w-5 text-primary-400" />
                <span className="text-gray-300">010-4222-2466</span>
              </div>
              <div className="flex items-center space-x-3">
                <Mail className="h-5 w-5 text-primary-400" />
                <span className="text-gray-300">eclsecond@naver.com</span>
              </div>
              <div className="flex items-center space-x-3">
                <MapPin className="h-5 w-5 text-primary-400" />
                <span className="text-gray-300">세종시 노을로</span>
              </div>
            </div>
          </div>

          {/* 빠른 링크 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">빠른 링크</h3>
            <ul className="space-y-2">
              <li><a href="/about" className="text-gray-300 hover:text-primary-400 transition-colors">학원소개</a></li>
              <li><a href="/courses" className="text-gray-300 hover:text-primary-400 transition-colors">강의안내</a></li>
              <li><a href="/contact" className="text-gray-300 hover:text-primary-400 transition-colors">문의하기</a></li>
            </ul>
          </div>

          {/* 운영시간 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">운영시간</h3>
            <div className="space-y-2 text-gray-300">
              <p>평일: 10:00 - 22:00</p>
              <p>토요일: 09:00 - 18:00</p>
              <p>일요일: 09:00 - 18:00</p>
            </div>
          </div>

          {/* 뉴스레터 구독 */}
          <div>
            <h3 className="text-lg font-semibold mb-4">뉴스레터 구독</h3>
            {isSubscribed ? (
              <div className="text-center">
                <CheckCircle className="h-8 w-8 text-green-400 mx-auto mb-2" />
                <p className="text-green-400 text-sm">구독이 완료되었습니다!</p>
                <button
                  onClick={() => setIsSubscribed(false)}
                  className="text-primary-400 hover:text-primary-300 text-sm mt-2"
                >
                  새로 구독하기
                </button>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} className="space-y-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="이메일 주소"
                  className="w-full px-3 py-2 bg-gray-800 border border-gray-700 rounded-lg text-white placeholder-gray-400 focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  required
                />
                {error && (
                  <p className="text-red-400 text-sm">{error}</p>
                )}
                <button
                  type="submit"
                  disabled={isLoading}
                  className="w-full bg-primary-600 hover:bg-primary-700 disabled:opacity-50 disabled:cursor-not-allowed text-white py-2 px-4 rounded-lg transition-colors duration-200 flex items-center justify-center"
                >
                  {isLoading ? (
                    <>
                      <div className="mr-2 h-4 w-4 animate-spin rounded-full border-2 border-white border-t-transparent"></div>
                      구독 중...
                    </>
                  ) : (
                    <>
                      <Send className="mr-2 h-4 w-4" />
                      구독하기
                    </>
                  )}
                </button>
              </form>
            )}
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
          <p>&copy; 2026 미래공학자교육센터. All rights reserved.</p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
