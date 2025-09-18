<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { authAPI } from '../api/auth.js'

const router = useRouter()
const username = ref('')
const password = ref('')

// activeField储存当前focus的目标
const activeField = ref('username') // 'username' | 'password'

// 12键布局：0-9 + 删除 + 确定（OK）
const keys = ['1','2','3','4','5','6','7','8','9','DEL','0','OK']

function setActive(field) {
  activeField.value = field
}

// 添加函数
function appendChar(char) {
  let target
  if (activeField.value === 'username') {
    target = username
  } else {
    target = password
  }
  target.value += char
}

// 删除函数
function handleDelete() {
  let target
  if (activeField.value === 'username') {
    target = username
  } else {
    target = password
  }
  target.value = target.value.slice(0, -1)
}

// TODO 
// 登陆函数 - 简单验证后跳转到图书管理页面
async function handleOk() {
  try{
  const res = await authAPI.login({ usernameOrEmail : username.value, password : password.value })
  if (res.success){
    alert("登陆成功")
    router.push('/books')
  }else if(res.status == 401){
    alert("用户名或密码错误")
  }

  }
  catch(e){
    alert("登陆失败" + e)
  }
}


// 按键处理函数
function handleKeyPress(k) {
  if (k === 'DEL') return handleDelete()
  if (k === 'OK') return handleOk()   //登陆
  appendChar(k)
}

function register(){
  router.push('/register')
}
</script>

<template>
  <div class="login-container">
    <div class="login">
      <div class="form">
        <h2>图书管理系统</h2>
        <h3>用户登录</h3>

        <label>账号</label>
        <input
          type="text"
          v-model="username"
          placeholder="请输入您的账号"
          @focus="setActive('username')"
        />

        <label>密码</label>
        <input
          type="text"
          v-model="password"
          placeholder="请输入您的密码"
          @focus="setActive('password')"
        />
      </div>

      <!--12键键盘-->
      <div class="keypad">
        <template v-for="k in keys" :key="k">
          <button type="button" @click="handleKeyPress(k)">
            {{ k }}
          </button>
        </template>
      </div>
      </div>
        <button type="button" @click="register">注册</button>
      </div>

</template>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 20px;
}

.login {
  display: flex;
  gap: 24px;
  align-items: flex-start;
  background: white;
  padding: 32px;
  border-radius: 12px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  max-width: 600px;
  width: 100%;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 16px;
  min-width: 280px;
}

.form h2 {
  color: #333;
  margin: 0 0 8px 0;
  font-size: 24px;
  text-align: center;
}

.form h3 {
  color: #666;
  margin: 0 0 24px 0;
  font-size: 16px;
  text-align: center;
  font-weight: normal;
}

.form label {
  font-weight: 500;
  color: #555;
  margin-bottom: 4px;
}

.form input {
  padding: 12px;
  border: 2px solid #e1e5e9;
  border-radius: 6px;
  font-size: 16px;
  transition: border-color 0.3s;
}

.form input:focus {
  outline: none;
  border-color: #667eea;
}

.keypad {
  display: grid;
  grid-template-columns: repeat(3, 70px);
  gap: 12px;
}

.keypad button {
  height: 50px;
  border: none;
  border-radius: 8px;
  font-size: 16px;
  font-weight: 500;
  cursor: pointer;
  transition: all 0.2s;
  background: #f8f9fa;
  color: #333;
}

.keypad button:hover {
  background: #e9ecef;
  transform: translateY(-1px);
}

.keypad button:active {
  transform: translateY(0);
}

.keypad button:nth-child(10), /* DEL */
.keypad button:nth-child(12) { /* OK */
  background: #667eea;
  color: white;
}

.keypad button:nth-child(10):hover,
.keypad button:nth-child(12):hover {
  background: #5a67d8;
}
</style>
