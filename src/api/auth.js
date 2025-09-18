import api from './index.js'

// 认证与用户管理相关 API
// 对接后端文档：/api/auth/*
export const authAPI = {
  // 用户注册 POST /api/auth/register
  register({ username, email, password, confirmPassword }) {
    returnapi.post('/auth/register', {
      username,
      email,
      password,
      confirmPassword
    })
  },

  // 用户登录 POST /api/auth/login
  // 成功后将 accessToken 持久化到 localStorage，供请求拦截器使用
  async login({ usernameOrEmail, password }) {
    const res = await api.post('/auth/login', { usernameOrEmail, password })
    try {
      const token = res?.data?.accessToken
      if (token) {
        localStorage.setItem('accessToken', token)
      }
    } catch (_) {}
    return res
  },

  // 获取当前用户 GET /api/auth/me
  me() {
    return api.get('/auth/me')
  },

  // 登出 POST /api/auth/logout
  // 无状态JWT下，后端可选实现；前端总是清理令牌
  async logout() {
    try {
      await api.post('/auth/logout')
    } catch (_) {
      // 忽略后端登出失败，保证前端本地状态被清理
    } finally {
      try {
        localStorage.removeItem('accessToken')
      } catch (_) {}
    }
  },

  //发送验证码 POST /api/auth/send-email
  async sendEmail(email){
    await api.post('/auth/send-email', { email })
  },

  //验证验证码 POST /api/auth/verify-email
  async verifyEmail(email, code) {
    await api.post('/auth/verify-email', { email, code })
  }

  //检查验证状态
  
}

export default authAPI