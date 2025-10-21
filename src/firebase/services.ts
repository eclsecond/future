import { 
  collection, 
  addDoc, 
  getDocs, 
  doc, 
  updateDoc, 
  deleteDoc, 
  query, 
  orderBy, 
  where,
  Timestamp 
} from 'firebase/firestore'
import { db } from './config'

// 문의 데이터 타입 정의
export interface ContactFormData {
  name: string
  email: string
  phone?: string
  grade?: string
  subject: string
  message: string
  createdAt: Timestamp
  status: 'pending' | 'replied' | 'closed'
}

// 문의 데이터 저장
export const saveContactForm = async (formData: Omit<ContactFormData, 'createdAt' | 'status'>) => {
  try {
    const docRef = await addDoc(collection(db, 'contacts'), {
      ...formData,
      createdAt: Timestamp.now(),
      status: 'pending'
    })
    console.log('문의가 성공적으로 저장되었습니다:', docRef.id)
    return docRef.id
  } catch (error) {
    console.error('문의 저장 중 오류가 발생했습니다:', error)
    throw error
  }
}

// 모든 문의 데이터 가져오기 (관리자용)
export const getAllContacts = async () => {
  try {
    const q = query(collection(db, 'contacts'), orderBy('createdAt', 'desc'))
    const querySnapshot = await getDocs(q)
    return querySnapshot.docs.map(doc => ({
      id: doc.id,
      ...doc.data()
    }))
  } catch (error) {
    console.error('문의 데이터를 가져오는 중 오류가 발생했습니다:', error)
    throw error
  }
}

// 문의 상태 업데이트
export const updateContactStatus = async (contactId: string, status: 'pending' | 'replied' | 'closed') => {
  try {
    const contactRef = doc(db, 'contacts', contactId)
    await updateDoc(contactRef, { status })
    console.log('문의 상태가 업데이트되었습니다:', status)
  } catch (error) {
    console.error('문의 상태 업데이트 중 오류가 발생했습니다:', error)
    throw error
  }
}

// 문의 삭제
export const deleteContact = async (contactId: string) => {
  try {
    await deleteDoc(doc(db, 'contacts', contactId))
    console.log('문의가 삭제되었습니다:', contactId)
  } catch (error) {
    console.error('문의 삭제 중 오류가 발생했습니다:', error)
    throw error
  }
}

// 뉴스레터 구독 데이터 타입
export interface NewsletterSubscription {
  email: string
  subscribedAt: Timestamp
  isActive: boolean
}

// 뉴스레터 구독
export const subscribeNewsletter = async (email: string) => {
  try {
    const docRef = await addDoc(collection(db, 'newsletter'), {
      email,
      subscribedAt: Timestamp.now(),
      isActive: true
    })
    console.log('뉴스레터 구독이 완료되었습니다:', docRef.id)
    return docRef.id
  } catch (error) {
    console.error('뉴스레터 구독 중 오류가 발생했습니다:', error)
    throw error
  }
}

// 뉴스레터 구독 해지
export const unsubscribeNewsletter = async (email: string) => {
  try {
    const q = query(collection(db, 'newsletter'), where('email', '==', email))
    const querySnapshot = await getDocs(q)
    
    const updatePromises = querySnapshot.docs.map(doc => 
      updateDoc(doc.ref, { isActive: false })
    )
    
    await Promise.all(updatePromises)
    console.log('뉴스레터 구독이 해지되었습니다:', email)
  } catch (error) {
    console.error('뉴스레터 구독 해지 중 오류가 발생했습니다:', error)
    throw error
  }
}
