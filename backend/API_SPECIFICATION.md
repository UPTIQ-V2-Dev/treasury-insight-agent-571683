# API Specification

## Database Models

```prisma
model User {
  id              Int      @id @default(autoincrement())
  email           String   @unique
  name            String?
  password        String
  role            String   @default("USER")
  isEmailVerified Boolean  @default(false)
  createdAt       DateTime @default(now())
  updatedAt       DateTime @updatedAt
  Token           Token[]
}

model Token {
  id          Int       @id @default(autoincrement())
  token       String
  type        String
  expires     DateTime
  blacklisted Boolean
  createdAt   DateTime  @default(now())
  user        User      @relation(fields: [userId], references: [id])
  userId      Int
}
```

## API Endpoints

---

EP: POST /v1/auth/register
DESC: Register a new user account.
IN: body:{name:str!, email:str!, password:str!}
OUT: 201:{user:{id:int, email:str, name:str, role:str, isEmailVerified:bool, createdAt:str, updatedAt:str}, tokens:{access:{token:str, expires:str}, refresh:{token:str, expires:str}}}
ERR: {"400":"Duplicate email or validation failed", "500":"Internal server error"}
EX_REQ: curl -X POST /v1/auth/register -H "Content-Type: application/json" -d '{"name":"John Doe","email":"john@example.com","password":"password123"}'
EX_RES_201: {"user":{"id":1,"email":"john@example.com","name":"John Doe","role":"USER","isEmailVerified":false,"createdAt":"2025-10-27T10:30:00Z","updatedAt":"2025-10-27T10:30:00Z"},"tokens":{"access":{"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...","expires":"2025-10-27T11:30:00Z"},"refresh":{"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...","expires":"2025-11-03T10:30:00Z"}}}

---

EP: POST /v1/auth/login
DESC: Authenticate user and get access tokens.
IN: body:{email:str!, password:str!}
OUT: 200:{user:{id:int, email:str, name:str, role:str, isEmailVerified:bool, createdAt:str, updatedAt:str}, tokens:{access:{token:str, expires:str}, refresh:{token:str, expires:str}}}
ERR: {"401":"Invalid email or password", "400":"Validation failed", "500":"Internal server error"}
EX_REQ: curl -X POST /v1/auth/login -H "Content-Type: application/json" -d '{"email":"john@example.com","password":"password123"}'
EX_RES_200: {"user":{"id":1,"email":"john@example.com","name":"John Doe","role":"USER","isEmailVerified":false,"createdAt":"2025-10-27T10:30:00Z","updatedAt":"2025-10-27T10:30:00Z"},"tokens":{"access":{"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...","expires":"2025-10-27T11:30:00Z"},"refresh":{"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...","expires":"2025-11-03T10:30:00Z"}}}

---

EP: POST /v1/auth/logout
DESC: Logout user by blacklisting refresh token.
IN: body:{refreshToken:str!}
OUT: 204:{}
ERR: {"404":"Refresh token not found", "400":"Validation failed", "500":"Internal server error"}
EX_REQ: curl -X POST /v1/auth/logout -H "Content-Type: application/json" -d '{"refreshToken":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."}'
EX_RES_204: {}

---

EP: POST /v1/auth/refresh-tokens
DESC: Refresh access and refresh tokens.
IN: body:{refreshToken:str!}
OUT: 200:{access:{token:str, expires:str}, refresh:{token:str, expires:str}}
ERR: {"401":"Invalid or expired refresh token", "400":"Validation failed", "500":"Internal server error"}
EX_REQ: curl -X POST /v1/auth/refresh-tokens -H "Content-Type: application/json" -d '{"refreshToken":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."}'
EX_RES_200: {"access":{"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...","expires":"2025-10-27T11:30:00Z"},"refresh":{"token":"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...","expires":"2025-11-03T10:30:00Z"}}

---

EP: POST /v1/auth/forgot-password
DESC: Send password reset email to user.
IN: body:{email:str!}
OUT: 204:{}
ERR: {"404":"User not found", "400":"Validation failed", "500":"Internal server error"}
EX_REQ: curl -X POST /v1/auth/forgot-password -H "Content-Type: application/json" -d '{"email":"john@example.com"}'
EX_RES_204: {}

---

EP: POST /v1/auth/reset-password
DESC: Reset user password using reset token.
IN: query:{token:str!} body:{password:str!}
OUT: 204:{}
ERR: {"401":"Invalid or expired reset token", "400":"Validation failed", "500":"Internal server error"}
EX_REQ: curl -X POST "/v1/auth/reset-password?token=resetTokenHere" -H "Content-Type: application/json" -d '{"password":"newPassword123"}'
EX_RES_204: {}

---

EP: POST /v1/auth/send-verification-email
DESC: Send email verification to authenticated user.
IN: headers:{Authorization:str!}
OUT: 204:{}
ERR: {"401":"Unauthorized", "500":"Internal server error"}
EX_REQ: curl -X POST /v1/auth/send-verification-email -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
EX_RES_204: {}

---

EP: POST /v1/auth/verify-email
DESC: Verify user email using verification token.
IN: query:{token:str!}
OUT: 204:{}
ERR: {"401":"Invalid or expired verification token", "400":"Validation failed", "500":"Internal server error"}
EX_REQ: curl -X POST "/v1/auth/verify-email?token=verificationTokenHere"
EX_RES_204: {}

---

EP: POST /v1/users
DESC: Create a new user (admin only).
IN: headers:{Authorization:str!} body:{name:str!, email:str!, password:str!, role:str!}
OUT: 201:{id:int, email:str, name:str, role:str, isEmailVerified:bool, createdAt:str, updatedAt:str}
ERR: {"400":"Duplicate email or validation failed", "401":"Unauthorized", "403":"Forbidden - admin access required", "500":"Internal server error"}
EX_REQ: curl -X POST /v1/users -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." -H "Content-Type: application/json" -d '{"name":"Jane Doe","email":"jane@example.com","password":"password123","role":"USER"}'
EX_RES_201: {"id":2,"email":"jane@example.com","name":"Jane Doe","role":"USER","isEmailVerified":false,"createdAt":"2025-10-27T10:35:00Z","updatedAt":"2025-10-27T10:35:00Z"}

---

EP: GET /v1/users
DESC: Get paginated list of all users (admin only).
IN: headers:{Authorization:str!} query:{name:str, role:str, sortBy:str, limit:int, page:int}
OUT: 200:{results:arr[{id:int, email:str, name:str, role:str, isEmailVerified:bool, createdAt:str, updatedAt:str}], page:int, limit:int, totalPages:int, totalResults:int}
ERR: {"401":"Unauthorized", "403":"Forbidden - admin access required", "400":"Validation failed", "500":"Internal server error"}
EX_REQ: curl -X GET "/v1/users?page=1&limit=10&sortBy=createdAt:desc" -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
EX_RES_200: {"results":[{"id":1,"email":"john@example.com","name":"John Doe","role":"USER","isEmailVerified":true,"createdAt":"2025-10-27T10:30:00Z","updatedAt":"2025-10-27T10:30:00Z"}],"page":1,"limit":10,"totalPages":1,"totalResults":1}

---

EP: GET /v1/users/:userId
DESC: Get specific user by ID.
IN: headers:{Authorization:str!} params:{userId:int!}
OUT: 200:{id:int, email:str, name:str, role:str, isEmailVerified:bool, createdAt:str, updatedAt:str}
ERR: {"401":"Unauthorized", "403":"Forbidden - can only access own data unless admin", "404":"User not found", "400":"Validation failed", "500":"Internal server error"}
EX_REQ: curl -X GET /v1/users/1 -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
EX_RES_200: {"id":1,"email":"john@example.com","name":"John Doe","role":"USER","isEmailVerified":true,"createdAt":"2025-10-27T10:30:00Z","updatedAt":"2025-10-27T10:30:00Z"}

---

EP: PATCH /v1/users/:userId
DESC: Update specific user by ID.
IN: headers:{Authorization:str!} params:{userId:int!} body:{name:str, email:str, password:str}
OUT: 200:{id:int, email:str, name:str, role:str, isEmailVerified:bool, createdAt:str, updatedAt:str}
ERR: {"400":"Duplicate email or validation failed", "401":"Unauthorized", "403":"Forbidden - can only update own data unless admin", "404":"User not found", "500":"Internal server error"}
EX_REQ: curl -X PATCH /v1/users/1 -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." -H "Content-Type: application/json" -d '{"name":"John Updated"}'
EX_RES_200: {"id":1,"email":"john@example.com","name":"John Updated","role":"USER","isEmailVerified":true,"createdAt":"2025-10-27T10:30:00Z","updatedAt":"2025-10-27T10:40:00Z"}

---

EP: DELETE /v1/users/:userId
DESC: Delete specific user by ID.
IN: headers:{Authorization:str!} params:{userId:int!}
OUT: 200:{}
ERR: {"401":"Unauthorized", "403":"Forbidden - can only delete own account unless admin", "404":"User not found", "400":"Validation failed", "500":"Internal server error"}
EX_REQ: curl -X DELETE /v1/users/1 -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
EX_RES_200: {}

---

EP: POST /v1/mcp
DESC: Execute MCP tool with authentication.
IN: headers:{Authorization:str!} body:{tool:str!, inputs:obj}
OUT: 200:{result:obj}
ERR: {"401":"Unauthorized", "400":"Invalid tool or inputs", "500":"Internal server error"}
EX_REQ: curl -X POST /v1/mcp -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." -H "Content-Type: application/json" -d '{"tool":"userTool","inputs":{"action":"get","userId":1}}'
EX_RES_200: {"result":{"success":true,"data":"Tool executed successfully"}}

---

EP: GET /v1/mcp
DESC: Get available MCP tools and their schemas.
IN: headers:{Authorization:str!}
OUT: 200:{tools:arr[{id:str, name:str, description:str, inputSchema:obj, outputSchema:obj}]}
ERR: {"401":"Unauthorized", "500":"Internal server error"}
EX_REQ: curl -X GET /v1/mcp -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
EX_RES_200: {"tools":[{"id":"userTool","name":"User Tool","description":"Tool for user operations","inputSchema":{"type":"object","properties":{"action":{"type":"string"}}},"outputSchema":{"type":"object","properties":{"result":{"type":"string"}}}}]}

---

EP: DELETE /v1/mcp
DESC: Delete or reset MCP tool state.
IN: headers:{Authorization:str!} body:{tool:str!, action:str}
OUT: 200:{success:bool, message:str}
ERR: {"401":"Unauthorized", "400":"Invalid tool or action", "500":"Internal server error"}
EX_REQ: curl -X DELETE /v1/mcp -H "Authorization: Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..." -H "Content-Type: application/json" -d '{"tool":"userTool","action":"reset"}'
EX_RES_200: {"success":true,"message":"Tool state reset successfully"}

## Authentication

All endpoints except registration, login, logout, token refresh, forgot password, reset password, and email verification require Bearer token authentication in the Authorization header:

```
Authorization: Bearer <access_token>
```

## Error Responses

All error responses follow this structure:

```json
{
    "code": 400,
    "message": "Error description"
}
```

## Rate Limiting

API endpoints are rate-limited. Refer to response headers for rate limit information.

## Pagination

List endpoints support pagination with the following query parameters:

- `page`: Page number (default: 1)
- `limit`: Items per page (default: 10, max: 100)
- `sortBy`: Sort field with direction (e.g., "createdAt:desc")

Paginated responses include:

- `results`: Array of items
- `page`: Current page number
- `limit`: Items per page
- `totalPages`: Total number of pages
- `totalResults`: Total number of items
