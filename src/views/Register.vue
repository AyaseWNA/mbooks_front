<script setup>
import { useRouter } from 'vue-router'
import { ref, computed } from 'vue'
import { authAPI } from '../api/auth.js'

const router = useRouter()
const username = ref('')
const email = ref('')
const password = ref('')
const confirmPassword = ref('')
const loading = ref('')
const res = ref('')
const verifycode = ref('')
const countVertifyCode = ref('')
const isCodeSending = ref(false) // 是否正在发送验证码
const countdown = ref('')

// const loading = ref(false)
// const error = ref('')

// const usernameRule = /^(?=.{3,50}$)[A-Za-z0-9_]+$/
// const emailRule = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

const usernameError = computed(function(){
  if (!username.value) return '用户名不能为空'
  else return ''
})

const emailError = computed(function(){
  if (!email.value) return '邮箱不能为空'
  else return ''
})

const passwordError = computed(function(){
  if (!password.value) return '密码不能为空'
  else return ''
})

const confirmPasswordError = computed(function(){
  if (password.value !== confirmPassword.value) return '密码不相同'
  else return ''
})

const isValid = computed(function(){
  if (!username.value ||!email.value||!password.value||password.value !== confirmPassword.value)
  return true
})

//--------------------------邮箱以及验证码相关部分-----------------------------------------------
async function sendCode(){
  //TODO  发送验证码
  if(email.value && countVertifyCode.value == 0){
    try {
      isCodeSending.value = true
      await authAPI.sendEmail(email.value)
      startCountdown()
      isCodeSending.value = false
    }
    catch(e){
    alert("出现错误" + e)
    }
  }else{
    alert("正在发送验证码或者邮箱为空")
  }
} 

//计时器
function startCountdown(){
  countVertifyCode.value = 60
  const timer = setInterval(function(){
    countVertifyCode.value -= 1

    if (countVertifyCode.value <= 0){
      clearInterval(timer)
      countdown.value = 0
    }
  },1000
)}
//设置发送按钮文本
const sendButtonText = computed(()=> {
  if (isCodeSending.value) {return '发送中...'}
  if (countVertifyCode.value > 0) {return `${countVertifyCode.value}喵后重发`}
  return '发送验证码'
}
)
//检查是否能发送
const isSendDisbaled = computed(()=>{
  if (!isCodeSending.value || countVertifyCode.value > 0 || !email.value) return false
})
//-------------------登陆部分------------------------------------------------------------------------
async function handleRegister() {
  if(!isValid.value){
    loading.value = true
  }
  else{
    alert("验证出错")
  }
  
  try {
    const res = await authAPI.register({
      username: username.value.trim(),
      email: email.value.trim(),
      password: password.value,
      confirmPassword: confirmPassword.value
    })

    if (res.success){
      alert("注册完成，回到登陆")
      router.push('/login')
    }
    }
finally{
    loading.value = false
}
}
</script>

<template>
  <div class="login-container">
    <div class="login">
      <div class="form">
        <h2>图书管理系统</h2>
        <h3>用户注册</h3>

        <label>账号</label>
        <input
          type="text"
          v-model.trim="username"
          placeholder="3-50位，字母/数字/下划线"
        />
        <small class="hint error" v-if="usernameError">{{ usernameError }}</small>

        <label>邮箱</label>
        <input
          type="email"
          v-model.trim="email"
          placeholder="请输入邮箱"
        />
        <small class="hint error" v-if="emailError">{{ emailError }}</small>

        <div class="verify-group">
          <input type="text" placeholder="请输入6位验证码" maxlength="6" />
           <button class="send-verifycode" @click="sendCode" :disabled="isSendDisbaled">{{ sendButtonText }}</button>
        </div>


        <label>密码</label>
        <input
          type="password"
          v-model="password"
          placeholder="6-50位密码"
        />
        <small class="hint error" v-if="passwordError">{{ passwordError }}</small>

        <label>确认密码</label>
        <input
          type="password"
          v-model="confirmPassword"
          placeholder="再次输入密码"
        />

        <small class="hint error" v-if="confirmPasswordError">{{ confirmPasswordError }}</small>

        <!-- <label>验证码</label>
        <input
          type="verifycode"
          v-model="verifycode"
          placeholder="请查看邮箱并输入验证码"
        /> -->
        <!-- 邮箱输入组 -->
        <!-- <div class="input-group">
          <input type="email" placeholder="请输入邮箱" />
          <button class="send-code-btn">发送验证码</button>
        </div> -->

        <!-- 验证码输入组 -->


        <button
          type="button"
          :disabled="loading || isValid"
          @click="handleRegister"
        >
          {{ loading ? '注册中...' : '注册' }}
        </button>

        <button type="button" class="link" @click="backLogin">已有账户？去登录</button>


        </div>
      </div>
    </div>
</template>

<style scoped>
/*
  本段为注册页的样式，并对常见CSS属性给出直观注释，便于理解与修改。

  布局与排版相关（Flex 常用）：
  - display: flex                 将元素设为“弹性容器”，其直接子元素成为“弹性项目”
  - flex-direction: row|column    主轴方向：横向(row，默认) 或 纵向(column)
  - justify-content               沿“主轴”的对齐方式：flex-start/center/flex-end/space-between/space-around/space-evenly
  - align-items                   沿“交叉轴”的对齐方式：flex-start/center/flex-end/stretch/baseline
  - gap                           弹性子项之间的固定间距

  尺寸与间距：
  - width / max-width / min-height   宽度 / 最大宽度 / 最小高度（vh 为视口高度百分比）
  - padding / margin                 内边距 / 外边距

  视觉效果：
  - background: linear-gradient(...) 线性渐变背景：角度 + 颜色 + 颜色位置
  - border / border-radius            边框 / 圆角
  - box-shadow                        阴影：x偏移 y偏移 模糊半径 颜色
  - transition                        过渡动画：属性 时长 速度曲线
  - transform: translateY(...)        位移变换：Y轴上下位移，常用于悬浮/点击微交互
*/

.login-container {
  /* 弹性布局，使内部块可轻松做水平/垂直居中 */
  display: flex;
  /* 沿主轴(水平)居中，令内部内容水平置中 */
  justify-content: center;
  /* 沿交叉轴(垂直)居中，令内部内容垂直置中 */
  align-items: center;
  /* 最小高度占满一屏，使卡片始终在屏幕中间 */
  min-height: 100vh;
  /* 线性渐变背景：从 135° 方向，#667eea 渐变至 #764ba2 */
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  /* 容器内边距，避免内容贴边 */
  padding: 20px;
}

.login {
  justify-content: center;
  /* 卡片容器采用弹性布局，便于横向排列子元素（当前仅有表单区） */
  display: flex;
  /* 子元素之间的固定间距，比通过margin更直观 */
  gap: 24px;
  /* 子项沿交叉轴(垂直方向)顶部对齐 */
  align-items: flex-start;
  /* 白色背景，形成卡片视觉 */
  background: white;
  /* 卡片内容留白 */
  padding: 32px;
  /* 圆角，让卡片更柔和 */
  border-radius: 12px;
  /* 阴影：营造卡片浮起的质感 */
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
  /* 最大宽度限制为 600px，避免过宽导致阅读性变差 */
  max-width: 600px;
  /* 宽度自适应可用空间（配合 max-width 生效） */
  width: 100%;
}

.form {
  /* 表单区域本身也用弹性布局 */
  display: flex;
  /* 改为纵向主轴，使表单项从上到下排列 */
  flex-direction: column;
  /* 表单控件之间的间距 */
  gap: 12px;
  /* 限制表单最小宽度，避免过窄 */
  min-width: 320px;
}

.form h2 {
  /* 标题颜色 */
  color: #333;
  /* 外边距：上0 右0 下8 左0 */
  margin: 0 0 8px 0;
  /* 字体大小 */
  font-size: 24px;
  /* 水平居中对齐文字 */
  text-align: center;
}

.form h3 {
  /* 次级标题颜色稍浅 */
  color: #666;
  /* 与上方元素拉开更大间距 */
  margin: 0 0 16px 0;
  /* 字体大小 */
  font-size: 16px;
  /* 居中对齐 */
  text-align: center;
  /* 常规字重（非加粗） */
  font-weight: normal;
}

.form label {
  /* 半粗体，更容易与输入内容区分 */
  font-weight: 500;
  /* 标签文字颜色 */
  color: #555;
  /* 底部留空隙，避免贴在输入框上 */
  margin-bottom: 4px;
}

.form input {
  /* 输入框内边距，扩大可点击/可读面积 */
  padding: 12px;
  /* 边框：2px 实线，浅灰色 */
  border: 2px solid #e1e5e9;
  /* 圆角 */
  border-radius: 6px;
  /* 文本字号 */
  font-size: 16px;
  /* 边框颜色变更时做 0.3s 过渡，显得更平滑 */
  transition: border-color 0.3s;
}

.form input:focus {
  /* 去掉默认的蓝色外描边 */
  outline: none;
  /* 聚焦态高亮边框颜色 */
  border-color: #667eea;
}

.hint {
  /* 辅助提示文字采用较小字号 */
  font-size: 12px;
  /* 次要信息用浅灰 */
  color: #888;
}

.error {
  /* 错误信息用红色强调 */
  color: #d9534f;
}

.global-error {
  /* 与上方内容拉开距离 */
  margin-top: 8px;
  /* 内边距让错误块更易读 */
  padding: 8px 10px;
  /* 浅红背景提示错误 */
  background: #fdecea;
  /* 文本使用更醒目的红色 */
  color: #d93025;
  /* 边框颜色与背景协调 */
  border: 1px solid #f5c6cb;
  /* 圆角外观 */
  border-radius: 6px;
}

button {
  /* 固定按钮高度，统一视觉 */
  height: 44px;
  /* 去默认边框 */
  border: none;
  /* 圆角按钮 */
  border-radius: 8px;
  /* 按钮文字大小 */
  font-size: 16px;
  /* 略加粗提升视觉权重 */
  font-weight: 600;
  /* 鼠标悬停为手型，暗示可点击 */
  cursor: pointer;
  /* 所有支持的变化做 0.2s 过渡，显得顺滑 */
  transition: all 0.2s;
  /* 主色背景 */
  background: #667eea;
  /* 白色文字，保证对比度 */
  color: white;
  /* 顶部留白，避免贴在上方元素 */
  margin-top: 8px;
}

button[disabled] {
  /* 降低不活跃按钮的可见度 */
  opacity: 0.6;
  /* 禁用时鼠标为禁止态 */
  cursor: not-allowed;
}

button.link {
  /* 链接风格：透明背景，仅保留文字颜色 */
  background: transparent;
  color: #667eea;
}

button:hover:not([disabled]) {
  /* 悬停变深一些，反馈更明显 */
  background: #5a67d8;
  /* 轻微上移，营造悬浮感 */
  transform: translateY(-1px);
}

button:active:not([disabled]) {
  /* 点击还原位移，形成按下效果 */
  transform: translateY(0);
}

.send-verifycode {
  background: #667eea;
  color: white;
  border: none;
  padding: 8px 16px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
  margin-top: 8px;
  transition: all 0.3s;
}

.send-verifycode:disabled {
  background: #ccc;
  cursor: not-allowed;
  opacity: 0.6;
}

.send-verifycode:hover:not(:disabled) {
  background: #5a67d8;
}

.verify-group {
  margin-top: 12px;
}
</style>