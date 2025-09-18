import axios from 'axios'

// 创建axios实例，设置基础配置
const api = axios.create({
  baseURL: '/api',
  timeout: 5000,
  headers: {
    'Content-Type': 'application/json'
  }
})

 // 请求拦截器：附加Authorization
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('accessToken')
    if (token) {
      config.headers = config.headers || {}
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => Promise.reject(error)
)

// 响应拦截器：简化响应数据并统一错误处理
api.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    const status = error?.response?.status
    const message = error?.response?.data?.message || error.message || '请求失败'
    console.error('API请求失败:', message)

    if (status === 401) {
      // 清除令牌并跳转登录
      try { localStorage.removeItem('accessToken') } catch (_) {}
      if (typeof window !== 'undefined') {
        window.location.href = '/login'
      }
    }
    return Promise.reject(new Error(message))
  }
)

// 图书管理相关API
export const bookAPI = {
  // 添加图书
  addBook(book) {
    return api.post('/books', book)
  },


  // 删除图书
  deleteBook(id) {
    return api.delete(`/books/${id}`)
  },


  // 搜索图书
  searchBooks(keyword) {
    return api.get(`/books/search?keyword=${encodeURIComponent(keyword)}`)
  },  

  // 根据ID获取图书
  getBookById(id) {
    return api.get(`/books/${id}`)
  },  

  // 获取所有图书
  getAllBooks() {
    return api.get('/books')
  },

  // 获取图书总数
  getBookCount() {
    return api.get('/books/count')
  },

  // 更新图书
  updateBook(id, book) {
    return api.put(`/books/${id}`, book)
  },
}

// 数据管理相关API  
export const dataAPI = {
  // 初始化测试数据
  initData() {
    return api.post('/data/init')
  },
  
  // 清空所有数据
  clearData() {
    return api.post('/data/clear')
  },
  
  // 重置数据
  resetData() {
    return api.post('/data/reset')
  }
}

export default api