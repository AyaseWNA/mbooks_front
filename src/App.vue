<template>
  <div id="app">
    <router-view />
  </div>
</template>

<script setup>
// App组件现在只作为路由容器
</script>

<style>
#app {
  width: 100%;
  min-height: 100vh;
}

/* 全局样式重置 */
* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  background-color: #f8f9fa;
  color: #333;
  line-height: 1.6;
}

/* 按钮通用样式 */
button {
  font-family: inherit;
  transition: all 0.2s ease;
}

button:hover {
  opacity: 0.9;
}

button:active {
  transform: scale(0.98);
}

/* 输入框通用样式 */
input {
  font-family: inherit;
}

input:focus {
  outline: none;
}
</style>
