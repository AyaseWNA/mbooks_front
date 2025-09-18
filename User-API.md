# 用户管理与认证后端API文档

版本: v0.1  
基础URL: http://localhost:8080

相关代码参考：
- 控制器（用户管理）：[UserController.java](houduan/src/main/java/com/example/houduan/controller/UserController.java:1)
- 控制器（认证，待完善）：[AuthController.java](houduan/src/main/java/com/example/houduan/controller/AuthController.java:1)
- 安全配置（待完善）：[SecurityConfig.java](houduan/src/main/java/com/example/houduan/config/SecurityConfig.java:1)

统一响应格式  
成功：HTTP 200/201；失败：400/401/403/404/409/422/500  
示例：
```json
{
  "success": true,
  "message": "操作成功",
  "data": {}
}
```

鉴权与角色
- 公开：POST /api/auth/register, POST /api/auth/login
- 登录：GET /api/auth/me, POST /api/auth/logout, GET/PUT /api/users/profile, PUT /api/users/change-password
- 管理员：GET /api/users, PUT /api/users/{id}/status, DELETE /api/users/{id}
- 令牌传递：Authorization: Bearer {accessToken}

字段与校验建议
- username: 3-50, 字母数字下划线
- email: 邮箱格式
- password: 6-50
- avatarUrl: URL

时间格式：ISO-8601 (e.g. 2024-01-20T14:25:30)

一、认证接口 Auth

1) 用户注册 POST /api/auth/register  
权限：公开  
请求体：
```json
{
  "username": "testuser",
  "email": "test@example.com",
  "password": "password123",
  "confirmPassword": "password123"
}
```
成功响应：201 Created
```json
{
  "success": true,
  "message": "注册成功",
  "data": {
    "userId": 1,
    "username": "testuser",
    "email": "test@example.com",
    "role": "USER"
  }
}
```
失败情况：
- 400 用户名/邮箱/密码为空或不合法
- 409 用户名或邮箱已存在

curl：
```bash
curl -X POST http://localhost:8080/api/auth/register \
  -H "Content-Type: application/json" \
  -d '{
    "username":"testuser",
    "email":"test@example.com",
    "password":"password123",
    "confirmPassword":"password123"
  }'
```

2) 用户登录 POST /api/auth/login  
权限：公开  
请求体：
```json
{
  "usernameOrEmail": "testuser",
  "password": "password123"
}
```
成功响应：200 OK
```json
{
  "success": true,
  "message": "登录成功",
  "data": {
    "accessToken": "eyJhbGciOiJIUzI1NiIs...",
    "tokenType": "Bearer",
    "expiresIn": 86400,
    "user": {
      "id": 1,
      "username": "testuser",
      "email": "test@example.com",
      "role": "USER"
    }
  }
}
```
失败情况：
- 401 用户名/密码错误
- 403 账户被禁用（若实现）

curl：
```bash
curl -X POST http://localhost:8080/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "usernameOrEmail":"testuser",
    "password":"password123"
  }'
```

3) 当前用户 GET /api/auth/me  
权限：登录  
请求头：Authorization: Bearer {token}  
成功响应：200 OK
```json
{
  "success": true,
  "message": "Token有效",
  "data": {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com",
    "role": "USER",
    "emailVerified": false
  }
}
```

4) 登出 POST /api/auth/logout  
权限：登录  
说明：无状态JWT可直接在前端丢弃令牌；如需黑名单则后端记录  
成功响应：200 OK
```json
{ "success": true, "message": "退出登录成功", "data": null }
```

5) 发送验证邮件 POST /api/auth/send-verification-email（预留）  
权限：登录  
请求体：{ "email": "test@example.com" }  
成功响应：200 OK

6) 验证邮箱 POST /api/auth/verify-email（预留）  
权限：公开/登录（取决于方案）  
请求体：{ "verificationCode": "123456" }  
成功响应：200 OK

7) 忘记密码 POST /api/auth/forgot-password  
权限：公开  
请求体：{ "email": "test@example.com" }  
成功响应：200 OK（无论邮箱是否存在避免信息泄露）

8) 重置密码 POST /api/auth/reset-password  
权限：公开  
请求体：{ "token": "xxx", "newPassword": "xxx", "confirmPassword": "xxx" }  
成功响应：200 OK

二、用户管理接口 Users

1) 获取个人信息 GET /api/users/profile  
权限：登录  
请求头：Authorization: Bearer {token}  
成功响应：200 OK
```json
{
  "success": true,
  "message": "获取个人信息成功",
  "data": {
    "id": 1,
    "username": "testuser",
    "email": "test@example.com",
    "role": "USER",
    "status": "ACTIVE",
    "realName": "张三",
    "avatarUrl": "http://example.com/avatar.jpg",
    "createdAt": "2024-01-15T10:30:00",
    "lastLoginAt": "2024-01-20T14:25:30"
  }
}
```

2) 更新个人信息 PUT /api/users/profile  
权限：登录  
请求体：
```json
{
  "realName": "李四",
  "avatarUrl": "http://example.com/new.jpg"
}
```
成功响应：200 OK

3) 修改密码 PUT /api/users/change-password  
权限：登录  
请求体：
```json
{
  "currentPassword": "oldpassword123",
  "newPassword": "newpassword123",
  "confirmPassword": "newpassword123"
}
```
成功响应：200 OK  
失败情况：400 当前密码错误 或 新密码不合法

4) 获取用户列表 GET /api/users?page=0&size=10&keyword=test  
权限：管理员  
响应：
```json
{
  "success": true,
  "message": "获取用户列表成功",
  "data": {
    "content": [
      {
        "id": 1,
        "username": "testuser",
        "email": "test@example.com",
        "role": "USER",
        "status": "ACTIVE",
        "createdAt": "2024-01-15T10:30:00"
      }
    ],
    "totalElements": 1,
    "totalPages": 1,
    "pageNumber": 0,
    "pageSize": 10
  }
}
```

5) 更新用户状态 PUT /api/users/{id}/status?status=DISABLED  
权限：管理员  
成功响应：200 OK  
失败情况：400 无效状态；404 用户不存在

6) 删除用户 DELETE /api/users/{id}  
权限：管理员  
成功响应：200 OK 或 204 No Content

三、错误码与典型错误
- 400 Bad Request：参数不合法、两次密码不一致、无效状态
- 401 Unauthorized：未携带或无效Token
- 403 Forbidden：权限不足（需管理员）
- 404 Not Found：资源不存在（用户不存在）
- 409 Conflict：用户名/邮箱冲突
- 422 Unprocessable Entity：字段级校验失败（@Valid）
- 500 Internal Server Error：未知错误

四、前端对接建议
- Token存储：建议仅存内存或HttpOnly Cookie；若存localStorage需配合短期令牌刷新机制
- Axios拦截器：自动附加Authorization头；遇到401跳转登录
- 统一错误处理：后端返回 {success:false,message,data:null} 时优先展示message
- 表单校验：前端与后端规则一致（用户名、邮箱、密码长度）

示例：附带Authorization头的请求
```bash
curl -H "Authorization: Bearer <TOKEN>" http://localhost:8080/api/users/profile
```

五、数据模型形状（建议）
- UserResponse：id, username, email, role, status, realName, avatarUrl, createdAt, lastLoginAt
- JwtResponse：accessToken, tokenType, expiresIn, user(UserResponse)
- RegisterRequest：username, email, password, confirmPassword
- LoginRequest：usernameOrEmail, password
- UpdateProfileRequest：realName, avatarUrl
- ChangePasswordRequest：currentPassword, newPassword, confirmPassword

六、安全与实现提示
- 密码加密：使用BCrypt，严禁明文存储
- 认证：完成 JwtService 后生成/验证令牌；在 SecurityConfig 放行登录注册，其余受保护
- 用户名/邮箱唯一：注册前检查，冲突返回409
- 忘记密码：生成一次性token（含过期时间），校验并失效
- 不要泄露帐号存在性：找回密码接口总是返回成功提示

七、变更记录
- v0.1 初版，覆盖认证与用户管理核心接口

附：快速自检清单
- [ ] 所有受保护接口是否校验Bearer令牌
- [ ] 注册/登录输入是否做前后端双重校验
- [ ] 是否隐藏了用户密码等敏感字段
- [ ] 管理员接口是否加了权限控制
- [ ] 错误响应是否统一为 success/message/data

完