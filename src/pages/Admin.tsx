import { useState, useEffect } from 'react'
import { Phone, Mail, Calendar, MessageSquare, CheckCircle, XCircle, Trash2 } from 'lucide-react'
import { getAllContacts, updateContactStatus, deleteContact, ContactFormData } from '../firebase/services'

const Admin = () => {
  const [contacts, setContacts] = useState<(ContactFormData & { id: string })[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState('')
  const [filter, setFilter] = useState<'all' | 'pending' | 'replied' | 'closed'>('all')

  useEffect(() => {
    loadContacts()
  }, [])

  const loadContacts = async () => {
    try {
      setLoading(true)
      const data = await getAllContacts()
      setContacts(data as (ContactFormData & { id: string })[])
    } catch (error) {
      console.error('문의 데이터 로드 중 오류:', error)
      setError('문의 데이터를 불러오는 중 오류가 발생했습니다.')
    } finally {
      setLoading(false)
    }
  }

  const handleStatusUpdate = async (contactId: string, newStatus: 'pending' | 'replied' | 'closed') => {
    try {
      await updateContactStatus(contactId, newStatus)
      setContacts(contacts.map(contact => 
        contact.id === contactId ? { ...contact, status: newStatus } : contact
      ))
    } catch (error) {
      console.error('상태 업데이트 중 오류:', error)
      setError('상태 업데이트 중 오류가 발생했습니다.')
    }
  }

  const handleDelete = async (contactId: string) => {
    if (!confirm('정말로 이 문의를 삭제하시겠습니까?')) return

    try {
      await deleteContact(contactId)
      setContacts(contacts.filter(contact => contact.id !== contactId))
    } catch (error) {
      console.error('삭제 중 오류:', error)
      setError('삭제 중 오류가 발생했습니다.')
    }
  }

  const filteredContacts = contacts.filter(contact => 
    filter === 'all' || contact.status === filter
  )

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'pending': return 'bg-yellow-100 text-yellow-800'
      case 'replied': return 'bg-green-100 text-green-800'
      case 'closed': return 'bg-gray-100 text-gray-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  const getStatusText = (status: string) => {
    switch (status) {
      case 'pending': return '대기중'
      case 'replied': return '답변완료'
      case 'closed': return '완료'
      default: return '알 수 없음'
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto mb-4"></div>
          <p className="text-gray-600">문의 데이터를 불러오는 중...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container-max py-8">
        <div className="bg-white rounded-lg shadow-lg p-6">
          <div className="flex justify-between items-center mb-6">
            <h1 className="text-3xl font-bold text-gray-900">관리자 대시보드</h1>
            <div className="flex space-x-2">
              <button
                onClick={() => setFilter('all')}
                className={`px-4 py-2 rounded-lg ${
                  filter === 'all' ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-700'
                }`}
              >
                전체 ({contacts.length})
              </button>
              <button
                onClick={() => setFilter('pending')}
                className={`px-4 py-2 rounded-lg ${
                  filter === 'pending' ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-700'
                }`}
              >
                대기중 ({contacts.filter(c => c.status === 'pending').length})
              </button>
              <button
                onClick={() => setFilter('replied')}
                className={`px-4 py-2 rounded-lg ${
                  filter === 'replied' ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-700'
                }`}
              >
                답변완료 ({contacts.filter(c => c.status === 'replied').length})
              </button>
              <button
                onClick={() => setFilter('closed')}
                className={`px-4 py-2 rounded-lg ${
                  filter === 'closed' ? 'bg-primary-600 text-white' : 'bg-gray-200 text-gray-700'
                }`}
              >
                완료 ({contacts.filter(c => c.status === 'closed').length})
              </button>
            </div>
          </div>

          {error && (
            <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-red-600">{error}</p>
            </div>
          )}

          <div className="space-y-4">
            {filteredContacts.length === 0 ? (
              <div className="text-center py-12">
                <MessageSquare className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                <p className="text-gray-500">문의가 없습니다.</p>
              </div>
            ) : (
              filteredContacts.map((contact) => (
                <div key={contact.id} className="border border-gray-200 rounded-lg p-6 hover:shadow-md transition-shadow">
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex-1">
                      <div className="flex items-center space-x-4 mb-2">
                        <h3 className="text-lg font-semibold text-gray-900">{contact.name}</h3>
                        <span className={`px-3 py-1 rounded-full text-sm ${getStatusColor(contact.status)}`}>
                          {getStatusText(contact.status)}
                        </span>
                      </div>
                      <div className="flex items-center space-x-6 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Mail className="h-4 w-4 mr-2" />
                          {contact.email}
                        </div>
                        {contact.phone && (
                          <div className="flex items-center">
                            <Phone className="h-4 w-4 mr-2" />
                            {contact.phone}
                          </div>
                        )}
                        {contact.grade && (
                          <div className="flex items-center">
                            <Calendar className="h-4 w-4 mr-2" />
                            {contact.grade}
                          </div>
                        )}
                      </div>
                    </div>
                    <div className="flex space-x-2">
                      {contact.status === 'pending' && (
                        <button
                          onClick={() => handleStatusUpdate(contact.id, 'replied')}
                          className="p-2 text-green-600 hover:bg-green-50 rounded-lg"
                          title="답변 완료로 변경"
                        >
                          <CheckCircle className="h-5 w-5" />
                        </button>
                      )}
                      {contact.status === 'replied' && (
                        <button
                          onClick={() => handleStatusUpdate(contact.id, 'closed')}
                          className="p-2 text-gray-600 hover:bg-gray-50 rounded-lg"
                          title="완료로 변경"
                        >
                          <XCircle className="h-5 w-5" />
                        </button>
                      )}
                      <button
                        onClick={() => handleDelete(contact.id)}
                        className="p-2 text-red-600 hover:bg-red-50 rounded-lg"
                        title="삭제"
                      >
                        <Trash2 className="h-5 w-5" />
                      </button>
                    </div>
                  </div>
                  
                  <div className="mb-4">
                    <h4 className="font-medium text-gray-900 mb-2">{contact.subject}</h4>
                    <p className="text-gray-600 whitespace-pre-wrap">{contact.message}</p>
                  </div>
                  
                  <div className="text-sm text-gray-500">
                    {contact.createdAt && new Date(contact.createdAt.seconds * 1000).toLocaleString('ko-KR')}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Admin
