# 图书管理系统 API 文档

## 📚 项目概述

这是一个基于Spring Boot + MySQL的图书管理后端系统，提供完整的REST API接口供前端调用。

### 技术栈
- **后端框架**：Spring Boot 3.5.4
- **数据库**：MySQL 8.x
- **ORM框架**：Spring Data JPA + Hibernate
- **构建工具**：Maven

### 项目结构
```
houduan/
├── src/main/java/com/example/houduan/
│   ├── entity/Book.java           # 图书实体类
│   ├── repository/BookRepository.java  # 数据访问层
│   ├── service/BookService.java   # 业务逻辑层
│   ├── controller/BookController.java  # 图书API控制器
│   ├── controller/DataController.java  # 数据管理API控制器
│   └── HouduanApplication.java    # 启动类
└── src/main/resources/
    └── application.properties     # 配置文件
```

## 🚀 启动项目

### 1. 数据库准备
```sql
-- 创建数据库（如果还没有）
CREATE DATABASE book CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
```

### 2. 配置数据库连接
编辑 `src/main/resources/application.properties`：
```properties
spring.datasource.username=你的MySQL用户名
spring.datasource.password=你的MySQL密码
```

### 3. 启动应用
```bash
cd houduan
mvn spring-boot:run
```

启动成功后，应用将运行在：http://localhost:8080

## 📖 API 接口文档

### 统一响应格式
所有API都返回统一的JSON格式：
```json
{
  "success": true,        // 操作是否成功
  "message": "操作消息",   // 提示信息
  "data": {}             // 返回的数据
}
```

---

## 📚 图书管理 API

### 1. 获取所有图书
- **接口**：`GET /api/books`
- **描述**：获取数据库中所有图书列表

**请求示例**：
```javascript
// axios调用
axios.get('http://localhost:8080/api/books')

// curl命令
curl -X GET http://localhost:8080/api/books
```

**响应示例**：
```json
{
  "success": true,
  "message": "获取图书列表成功",
  "data": [
    {
      "id": 1,
      "title": "Java编程思想",
      "author": "Bruce Eckel",
      "isbn": "978-0131872486"
    },
    {
      "id": 2,
      "title": "Spring Boot实战",
      "author": "Craig Walls",
      "isbn": "978-7115404671"
    }
  ]
}
```

### 2. 根据ID获取图书
- **接口**：`GET /api/books/{id}`
- **描述**：根据图书ID获取单本图书信息

**请求示例**：
```javascript
// axios调用
axios.get('http://localhost:8080/api/books/1')

// curl命令
curl -X GET http://localhost:8080/api/books/1
```

**响应示例**：
```json
{
  "success": true,
  "message": "获取图书成功",
  "data": {
    "id": 1,
    "title": "Java编程思想",
    "author": "Bruce Eckel",
    "isbn": "978-0131872486"
  }
}
```

### 3. 新增图书
- **接口**：`POST /api/books`
- **描述**：添加新图书到数据库

**请求示例**：
```javascript
// axios调用
axios.post('http://localhost:8080/api/books', {
  title: '新书名',
  author: '作者姓名',
  isbn: '978-1234567890'
})

// curl命令
curl -X POST http://localhost:8080/api/books \
  -H "Content-Type: application/json" \
  -d '{"title":"新书名","author":"作者姓名","isbn":"978-1234567890"}'
```

**请求体**：
```json
{
  "title": "新书名",      // 必填
  "author": "作者姓名",   // 必填
  "isbn": "978-1234567890"  // 必填，且唯一
}
```

**响应示例**：
```json
{
  "success": true,
  "message": "图书添加成功",
  "data": {
    "id": 9,
    "title": "新书名",
    "author": "作者姓名",
    "isbn": "978-1234567890"
  }
}
```

### 4. 更新图书
- **接口**：`PUT /api/books/{id}`
- **描述**：更新指定ID的图书信息

**请求示例**：
```javascript
// axios调用
axios.put('http://localhost:8080/api/books/1', {
  title: '更新后的书名',
  author: '更新后的作者',
  isbn: '978-0987654321'
})

// curl命令
curl -X PUT http://localhost:8080/api/books/1 \
  -H "Content-Type: application/json" \
  -d '{"title":"更新后的书名","author":"更新后的作者","isbn":"978-0987654321"}'
```

### 5. 删除图书
- **接口**：`DELETE /api/books/{id}`
- **描述**：删除指定ID的图书

**请求示例**：
```javascript
// axios调用
axios.delete('http://localhost:8080/api/books/1')

// curl命令
curl -X DELETE http://localhost:8080/api/books/1
```

### 6. 搜索图书
- **接口**：`GET /api/books/search?keyword={关键词}`
- **描述**：在书名和作者中搜索包含关键词的图书

**请求示例**：
```javascript
// axios调用
axios.get('http://localhost:8080/api/books/search?keyword=Java')

// curl命令
curl -X GET "http://localhost:8080/api/books/search?keyword=Java"
```

### 7. 统计图书数量
- **接口**：`GET /api/books/count`
- **描述**：获取数据库中图书总数

**请求示例**：
```javascript
// axios调用
axios.get('http://localhost:8080/api/books/count')
```

---

## 🛠️ 数据管理 API

### 1. 初始化测试数据
- **接口**：`POST /api/data/init`
- **描述**：手动初始化8本测试图书数据

**请求示例**：
```javascript
// axios调用
axios.post('http://localhost:8080/api/data/init')

// curl命令
curl -X POST http://localhost:8080/api/data/init
```

### 2. 清空所有数据
- **接口**：`POST /api/data/clear`
- **描述**：删除数据库中所有图书（谨慎使用）

**请求示例**：
```javascript
// axios调用
axios.post('http://localhost:8080/api/data/clear')
```

### 3. 重置数据
- **接口**：`POST /api/data/reset`
- **描述**：清空现有数据并重新初始化测试数据

**请求示例**：
```javascript
// axios调用
axios.post('http://localhost:8080/api/data/reset')
```

---

## 🧪 测试步骤

### 1. 使用Postman测试
1. 启动项目后，打开Postman
2. 先调用 `POST http://localhost:8080/api/data/init` 初始化数据
3. 调用 `GET http://localhost:8080/api/books` 查看所有图书
4. 测试其他API接口

### 2. 使用浏览器测试
直接在浏览器中访问GET接口：
- http://localhost:8080/api/books
- http://localhost:8080/api/books/1
- http://localhost:8080/api/books/count
- http://localhost:8080/api/books/search?keyword=Java

### 3. Vue前端集成示例
```javascript
// 在Vue组件中使用
export default {
  data() {
    return {
      books: [],
      newBook: {
        title: '',
        author: '',
        isbn: ''
      }
    }
  },
  methods: {
    // 获取所有图书
    async fetchBooks() {
      try {
        const response = await axios.get('http://localhost:8080/api/books')
        if (response.data.success) {
          this.books = response.data.data
        }
      } catch (error) {
        console.error('获取图书失败:', error)
      }
    },
    
    // 添加图书
    async addBook() {
      try {
        const response = await axios.post('http://localhost:8080/api/books', this.newBook)
        if (response.data.success) {
          alert('添加成功!')
          this.fetchBooks() // 刷新列表
        }
      } catch (error) {
        console.error('添加失败:', error)
      }
    }
  },
  
  mounted() {
    this.fetchBooks() // 页面加载时获取数据
  }
}
```

---

## ❗ 常见问题

### 1. 数据库连接失败
- 检查MySQL服务是否启动
- 确认数据库名、用户名、密码是否正确
- 确认数据库`book`是否已创建

### 2. 端口冲突
如果8080端口被占用，可以在`application.properties`中修改：
```properties
server.port=8081
```

### 3. 跨域问题
项目已配置`@CrossOrigin(origins = "*")`，支持所有域名的跨域请求。

### 4. 中文乱码
项目已配置UTF-8编码，如果仍有乱码，请检查：
- 数据库字符集是否为utf8mb4
- 连接字符串中的编码配置

---

## 📝 数据库表结构

项目启动时会自动创建`books`表：

```sql
CREATE TABLE books (
    id BIGINT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(255) NOT NULL,
    author VARCHAR(255) NOT NULL,
    isbn VARCHAR(20) UNIQUE,
    INDEX idx_title (title),
    INDEX idx_author (author),
    INDEX idx_isbn (isbn)
);
```

---

## 🎯 学习要点

通过这个项目，您可以学习到：

1. **Spring Boot基础**：注解使用、自动配置
2. **MVC架构**：Controller-Service-Repository分层
3. **JPA/Hibernate**：实体映射、自动建表
4. **RESTful API**：标准的HTTP方法使用
5. **依赖注入**：@Autowired的使用
6. **异常处理**：统一的错误响应格式
7. **跨域配置**：前后端分离开发

项目完成！🎉