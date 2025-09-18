<script setup>
import { ref, onMounted } from 'vue'
import { bookAPI, dataAPI } from '../api/index.js'

// 响应式数据
const books = ref([])
const totalBooks = ref(0)
const searchKeyword = ref('')
const showAddForm = ref(false)
const editingBook = ref(null)
const loading = ref(false)

// 新书表单数据
const newBook = ref({
  title: '',
  author: '',
  isbn: ''
})

// 编辑表单数据
const editForm = ref({
  title: '',
  author: '',
  isbn: ''
})

// 页面加载时获取数据
onMounted(async () => {
  await fetchBooks()
  await fetchBookCount()
})

// 获取所有图书
async function fetchBooks() {
  try {
    loading.value = true
    const response = await bookAPI.getAllBooks()
    if (response.success) {
      books.value = response.data
    } else {
      alert('获取图书列表失败: ' + response.message)
    }
  } catch (error) {
    console.error('获取图书失败:', error)
    alert('获取图书列表失败，请检查后端服务是否启动')
  } finally {
    loading.value = false
  }
}

// 获取图书总数
async function fetchBookCount() {
  try {
    const response = await bookAPI.getBookCount()
    if (response.success) {
      totalBooks.value = response.data
    }
  } catch (error) {
    console.error('获取图书总数失败:', error)
  }
}

// 搜索图书
async function searchBooks() {
  if (!searchKeyword.value.trim()) {
    await fetchBooks()
    return
  }

  try {
    loading.value = true
    const response = await bookAPI.searchBooks(searchKeyword.value)
    if (response.success) {
      books.value = response.data
    }
  } catch (error) {
    console.error('搜索图书失败:', error)
    alert('搜索失败')
  } finally {
    loading.value = false
  }
}

// 清空搜索
async function clearSearch() {
  searchKeyword.value = ''
  await fetchBooks()
}

// 显示添加表单
function showAddBookForm() {
  showAddForm.value = true
  newBook.value = { title: '', author: '', isbn: '' }
}

// 添加图书
async function addBook() {
  if (!newBook.value.title || !newBook.value.author || !newBook.value.isbn) {
    alert('请填写完整的图书信息')
    return
  }

  try {
    const response = await bookAPI.addBook(newBook.value)
    if (response.success) {
      alert('图书添加成功！')
      showAddForm.value = false
      newBook.value = { title: '', author: '', isbn: '' }
      await fetchBooks()
      await fetchBookCount()
    } else {
      alert('添加失败: ' + response.message)
    }
  } catch (error) {
    console.error('添加图书失败:', error)
    alert('添加失败，可能是ISBN重复')
  }
}

// 编辑图书
function editBook(book) {
  editingBook.value = book.id
  editForm.value = { ...book }
}

// 保存编辑
async function saveEdit() {
  try {
    const response = await bookAPI.updateBook(editingBook.value, editForm.value)
    if (response.success) {
      alert('图书更新成功！')
      editingBook.value = null
      await fetchBooks()
    } else {
      alert('更新失败: ' + response.message)
    }
  } catch (error) {
    console.error('更新图书失败:', error)
    alert('更新失败')
  }
}

// 取消编辑
function cancelEdit() {
  editingBook.value = null
  editForm.value = { title: '', author: '', isbn: '' }
}

// 删除图书
async function deleteBook(id, title) {
  if (!confirm(`确定要删除《${title}》吗？`)) return

  try {
    const response = await bookAPI.deleteBook(id)
    if (response.success) {
      alert('删除成功！')
      await fetchBooks()
      await fetchBookCount()
    } else {
      alert('删除失败: ' + response.message)
    }
  } catch (error) {
    console.error('删除图书失败:', error)
    alert('删除失败')
  }
}

// 初始化测试数据
async function initTestData() {
  if (!confirm('确定要初始化测试数据吗？')) return

  try {
    const response = await dataAPI.initData()
    if (response.success) {
      alert('测试数据初始化成功！')
      await fetchBooks()
      await fetchBookCount()
    } else {
      alert('初始化失败: ' + response.message)
    }
  } catch (error) {
    console.error('初始化数据失败:', error)
    alert('初始化失败')
  }
}
</script>

<template>
  <div class="book-management">
    <!-- 顶部导航 -->
    <div class="header">
      <h1>📚 图书管理系统</h1>
      <div class="stats">
        <span>总计: {{ totalBooks }} 本图书</span>
      </div>
    </div>

    <!-- 搜索和操作栏 -->
    <div class="toolbar">
      <div class="search-box">
        <input
          type="text"
          v-model="searchKeyword"
          placeholder="搜索书名或作者..."
          @keyup.enter="searchBooks"
        />
        <button @click="searchBooks" class="search-btn">搜索</button>
        <button @click="clearSearch" class="clear-btn" v-if="searchKeyword">清空</button>
      </div>
      
      <div class="action-buttons">
        <button @click="showAddBookForm" class="add-btn">+ 添加图书</button>
        <button @click="initTestData" class="init-btn">初始化数据</button>
      </div>
    </div>

    <!-- 添加图书表单 -->
    <div v-if="showAddForm" class="modal-overlay" @click="showAddForm = false">
      <div class="modal" @click.stop>
        <h3>添加新图书</h3>
        <form @submit.prevent="addBook">
          <div class="form-group">
            <label>书名：</label>
            <input type="text" v-model="newBook.title" required />
          </div>
          <div class="form-group">
            <label>作者：</label>
            <input type="text" v-model="newBook.author" required />
          </div>
          <div class="form-group">
            <label>ISBN：</label>
            <input type="text" v-model="newBook.isbn" required />
          </div>
          <div class="form-actions">
            <button type="submit" class="save-btn">保存</button>
            <button type="button" @click="showAddForm = false" class="cancel-btn">取消</button>
          </div>
        </form>
      </div>
    </div>

    <!-- 图书列表 -->
    <div class="book-list">
      <div v-if="loading" class="loading">正在加载...</div>
      <div v-else-if="books.length === 0" class="empty">
        暂无图书数据，点击"初始化数据"添加测试数据
      </div>
      <div v-else class="books-grid">
        <div v-for="book in books" :key="book.id" class="book-card">
          <div v-if="editingBook === book.id" class="edit-form">
            <input v-model="editForm.title" placeholder="书名" />
            <input v-model="editForm.author" placeholder="作者" />
            <input v-model="editForm.isbn" placeholder="ISBN" />
            <div class="edit-actions">
              <button @click="saveEdit" class="save-btn">保存</button>
              <button @click="cancelEdit" class="cancel-btn">取消</button>
            </div>
          </div>
          <div v-else class="book-info">
            <h3>{{ book.title }}</h3>
            <p><strong>作者：</strong>{{ book.author }}</p>
            <p><strong>ISBN：</strong>{{ book.isbn }}</p>
            <div class="book-actions">
              <button @click="editBook(book)" class="edit-btn">编辑</button>
              <button @click="deleteBook(book.id, book.title)" class="delete-btn">删除</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<style scoped>
.book-management {
  max-width: 1200px;
  margin: 0 auto;
  padding: 20px;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 2px solid #e1e5e9;
}

.header h1 {
  color: #333;
  margin: 0;
}

.stats {
  color: #666;
  font-size: 16px;
}

.toolbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  gap: 20px;
  flex-wrap: wrap;
}

.search-box {
  display: flex;
  gap: 10px;
  align-items: center;
}

.search-box input {
  padding: 10px;
  border: 2px solid #e1e5e9;
  border-radius: 6px;
  width: 250px;
  font-size: 14px;
}

.search-btn, .clear-btn {
  padding: 10px 20px;
  border: none;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.search-btn {
  background: #007bff;
  color: white;
}

.clear-btn {
  background: #6c757d;
  color: white;
}

.action-buttons {
  display: flex;
  gap: 10px;
}

.add-btn {
  background: #28a745;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.init-btn {
  background: #17a2b8;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 14px;
}

.modal-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  display: flex;
  justify-content: center;
  align-items: center;
  z-index: 1000;
}

.modal {
  background: white;
  padding: 30px;
  border-radius: 8px;
  width: 400px;
  max-width: 90vw;
}

.modal h3 {
  margin-top: 0;
  color: #333;
}

.form-group {
  margin-bottom: 20px;
}

.form-group label {
  display: block;
  margin-bottom: 5px;
  color: #555;
  font-weight: 500;
}

.form-group input {
  width: 100%;
  padding: 10px;
  border: 2px solid #e1e5e9;
  border-radius: 6px;
  font-size: 14px;
}

.form-actions {
  display: flex;
  gap: 10px;
  justify-content: flex-end;
}

.loading, .empty {
  text-align: center;
  padding: 40px;
  color: #666;
  font-size: 18px;
}

.books-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(300px, 1fr));
  gap: 20px;
}

.book-card {
  border: 1px solid #e1e5e9;
  border-radius: 8px;
  padding: 20px;
  background: white;
  box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
  transition: transform 0.2s;
}

.book-card:hover {
  transform: translateY(-2px);
  box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
}

.book-info h3 {
  margin: 0 0 15px 0;
  color: #333;
  font-size: 18px;
}

.book-info p {
  margin: 8px 0;
  color: #666;
  font-size: 14px;
}

.book-actions {
  display: flex;
  gap: 10px;
  margin-top: 15px;
}

.edit-btn {
  background: #ffc107;
  color: #212529;
}

.delete-btn {
  background: #dc3545;
  color: white;
}

.save-btn {
  background: #28a745;
  color: white;
}

.cancel-btn {
  background: #6c757d;
  color: white;
}

.edit-btn, .delete-btn, .save-btn, .cancel-btn {
  border: none;
  padding: 8px 16px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

.edit-form {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.edit-form input {
  padding: 8px;
  border: 1px solid #ddd;
  border-radius: 4px;
}

.edit-actions {
  display: flex;
  gap: 10px;
}

button:hover {
  opacity: 0.9;
  transform: translateY(-1px);
}

button:active {
  transform: translateY(0);
}
</style>