# Treasury Solutions Application - Frontend Implementation Plan

## Tech Stack

- **React 19** with TypeScript
- **Vite** for build tooling
- **Tailwind CSS v4** for styling
- **shadcn/ui** components (already configured)
- **React Router DOM** for navigation
- **React Query** for API state management
- **React Hook Form + Zod** for form validation
- **Recharts** for data visualization
- **Vitest + React Testing Library** for testing

## Application Architecture

### Core Layout Structure

```
src/
├── components/
│   ├── layout/
│   │   ├── AppLayout.tsx
│   │   ├── Header.tsx
│   │   ├── Sidebar.tsx
│   │   └── Footer.tsx
│   ├── common/
│   └── ui/ (existing shadcn components)
├── pages/
├── hooks/
├── services/
├── types/
├── utils/
└── test/
```

## Page-by-Page Implementation Plan

### 1. Authentication & Layout Foundation

#### Components Needed:

- `AppLayout.tsx` - Main layout wrapper with sidebar
- `Header.tsx` - App header with user info and navigation
- `Sidebar.tsx` - Navigation sidebar with menu items
- `ProtectedRoute.tsx` - Route wrapper for authentication

#### Types:

- `User` (extend existing)
- `AuthState`
- `NavigationItem`

#### APIs:

- `POST /auth/login`
- `POST /auth/logout`
- `GET /auth/me`

### 2. Dashboard/Home Page (`/dashboard`)

#### Components:

- `DashboardPage.tsx` - Main dashboard container
- `MetricsOverview.tsx` - Key metrics cards
- `RecentActivity.tsx` - Recent uploads/analyses
- `QuickActions.tsx` - Upload and connect shortcuts

#### Utils:

- `formatCurrency.ts`
- `formatPercentage.ts`
- `chartHelpers.ts`

#### Types:

- `DashboardMetrics`
- `ActivityItem`
- `QuickAction`

#### APIs:

- `GET /dashboard/metrics`
- `GET /dashboard/recent-activity`

### 3. Statement Upload Page (`/upload`)

#### Components:

- `UploadPage.tsx` - Main upload container
- `FileUploadZone.tsx` - Drag & drop file uploader
- `BankConnectionModal.tsx` - Bank API connection form
- `UploadProgress.tsx` - Progress indicator
- `FilePreview.tsx` - Preview uploaded files

#### Utils:

- `fileValidation.ts`
- `uploadHelpers.ts`

#### Types:

- `FileUpload`
- `BankConnection`
- `UploadStatus`

#### APIs:

- `POST /upload/statement`
- `POST /connect/bank`
- `GET /upload/status/{id}`

### 4. Analysis Dashboard (`/analysis/:clientId`)

#### Components:

- `AnalysisPage.tsx` - Main analysis container
- `TransactionTable.tsx` - Categorized transactions table
- `CashFlowChart.tsx` - Inflow/outflow visualization
- `CategoryBreakdown.tsx` - Spending categories pie chart
- `LiquidityMetrics.tsx` - Liquidity analysis cards
- `FilterPanel.tsx` - Date/category filters

#### Utils:

- `transactionFilters.ts`
- `chartDataTransforms.ts`
- `metricsCalculations.ts`

#### Types:

- `Transaction`
- `Category`
- `CashFlowData`
- `LiquidityMetrics`
- `AnalysisFilters`

#### APIs:

- `GET /analysis/{clientId}/transactions`
- `GET /analysis/{clientId}/metrics`
- `GET /analysis/{clientId}/categories`

### 5. Recommendations Page (`/recommendations/:clientId`)

#### Components:

- `RecommendationsPage.tsx` - Main recommendations container
- `RecommendationCard.tsx` - Individual product recommendation
- `BenefitCalculator.tsx` - ROI/benefit display
- `ProductComparisonTable.tsx` - Side-by-side product comparison
- `RecommendationFilters.tsx` - Filter by product type/benefit

#### Utils:

- `benefitCalculations.ts`
- `recommendationSorting.ts`

#### Types:

- `Recommendation`
- `TreasuryProduct`
- `BenefitCalculation`
- `ProductComparison`

#### APIs:

- `GET /recommendations/{clientId}`
- `GET /products/catalog`
- `POST /recommendations/{clientId}/approve`

### 6. Reports Page (`/reports/:clientId`)

#### Components:

- `ReportsPage.tsx` - Main reports container
- `ReportPreview.tsx` - PDF/HTML report preview
- `ReportCustomization.tsx` - Report template options
- `ExportOptions.tsx` - Download format selection

#### Utils:

- `reportGeneration.ts`
- `pdfExport.ts`

#### Types:

- `ReportConfig`
- `ReportData`
- `ExportFormat`

#### APIs:

- `GET /reports/{clientId}/preview`
- `POST /reports/{clientId}/generate`
- `GET /reports/{clientId}/download/{format}`

### 7. Client Management Page (`/clients`)

#### Components:

- `ClientsPage.tsx` - Clients list and management
- `ClientCard.tsx` - Individual client summary
- `ClientSearch.tsx` - Search and filter clients
- `NewClientModal.tsx` - Add new client form

#### Types:

- `Client`
- `ClientSummary`
- `ClientFilters`

#### APIs:

- `GET /clients`
- `POST /clients`
- `PUT /clients/{id}`
- `DELETE /clients/{id}`

### 8. Admin/Settings Page (`/settings`)

#### Components:

- `SettingsPage.tsx` - Settings container with tabs
- `ThresholdSettings.tsx` - Liquidity/balance thresholds
- `ProductSettings.tsx` - Treasury product configurations
- `UserManagement.tsx` - User roles and permissions
- `SystemSettings.tsx` - General app settings

#### Types:

- `SystemSettings`
- `ThresholdConfig`
- `ProductConfig`
- `UserRole`

#### APIs:

- `GET /settings`
- `PUT /settings/thresholds`
- `PUT /settings/products`
- `GET /users`
- `PUT /users/{id}/role`

## Common Components & Utils

### Shared Components:

- `LoadingSpinner.tsx`
- `ErrorBoundary.tsx`
- `ConfirmDialog.tsx`
- `DataTable.tsx` (enhanced table with sorting/filtering)
- `StatusBadge.tsx`
- `CurrencyInput.tsx`
- `DateRangePicker.tsx`

### Custom Hooks:

- `useAuth.ts`
- `useFileUpload.ts`
- `useAnalytics.ts`
- `useExport.ts`
- `useWebSocket.ts` (for real-time updates)

### Services:

- `apiClient.ts` (enhanced with interceptors)
- `authService.ts`
- `uploadService.ts`
- `analyticsService.ts`
- `reportService.ts`

### Utils:

- `formatters.ts` (currency, date, percentage)
- `validators.ts` (Zod schemas)
- `constants.ts` (app constants, status enums)
- `errorHandling.ts`
- `chartConfigs.ts`

## Routing Structure

```typescript
/                           → redirect to /dashboard
/login                      → LoginPage
/dashboard                  → DashboardPage
/upload                     → UploadPage
/analysis/:clientId         → AnalysisPage
/recommendations/:clientId  → RecommendationsPage
/reports/:clientId         → ReportsPage
/clients                   → ClientsPage
/settings                  → SettingsPage (admin only)
```

## State Management Strategy

### React Query Usage:

- API data caching and synchronization
- Optimistic updates for user actions
- Background refetching for real-time data
- Error handling and retry logic

### Local State:

- Form state (React Hook Form)
- UI state (modals, filters, selections)
- Upload progress and file handling

## Testing Strategy

### Test Structure:

```
src/test/
├── __mocks__/
│   ├── api.ts
│   ├── charts.ts
│   └── files.ts
├── fixtures/
│   ├── transactions.ts
│   ├── recommendations.ts
│   └── users.ts
├── utils/
│   ├── test-utils.tsx
│   ├── mock-providers.tsx
│   └── test-helpers.ts
├── setup/
│   ├── setupTests.ts
│   ├── msw-handlers.ts
│   └── global-setup.ts
└── integration/
    ├── auth-flow.test.tsx
    ├── upload-flow.test.tsx
    └── analysis-flow.test.tsx
```

### Testing Approach:

#### 1. Test Utilities Setup

- **File**: `src/test/utils/test-utils.tsx`
- Custom render with providers (React Query, Router, Theme)
- Mock user interactions helpers
- Screen reader queries setup

#### 2. MSW (Mock Service Worker) Setup

- **File**: `src/test/setup/msw-handlers.ts`
- Mock all API endpoints
- Simulate various response scenarios (success, error, loading)
- Dynamic response generation for different test cases

#### 3. Component Testing Strategy

- **Unit Tests**: Each component in isolation
- **Integration Tests**: Page-level component interactions
- **E2E Scenarios**: Critical user workflows

#### 4. Test Categories:

##### Page Tests:

- `DashboardPage.test.tsx` - Dashboard metrics loading and display
- `UploadPage.test.tsx` - File upload and bank connection flows
- `AnalysisPage.test.tsx` - Transaction analysis and filtering
- `RecommendationsPage.test.tsx` - Product recommendations display
- `ReportsPage.test.tsx` - Report generation and export

##### Component Tests:

- `FileUploadZone.test.tsx` - Drag & drop functionality
- `TransactionTable.test.tsx` - Table sorting, filtering, pagination
- `CashFlowChart.test.tsx` - Chart rendering with mock data
- `RecommendationCard.test.tsx` - Product recommendation display
- `MetricsOverview.test.tsx` - Financial metrics calculations

##### Hook Tests:

- `useAuth.test.ts` - Authentication state management
- `useFileUpload.test.ts` - File upload progress and errors
- `useAnalytics.test.ts` - Analytics data fetching and caching

##### Service Tests:

- `apiClient.test.ts` - HTTP client with interceptors
- `uploadService.test.ts` - File upload service
- `reportService.test.ts` - Report generation service

##### Utility Tests:

- `formatters.test.ts` - Currency, date, percentage formatting
- `validators.test.ts` - Zod schema validation
- `chartHelpers.test.ts` - Chart data transformation

#### 5. Test Scenarios:

##### Form Validation Tests:

- Invalid file formats and sizes
- Required field validation
- Bank connection form errors
- Settings threshold validation

##### State Transition Tests:

- Upload progress states
- Analysis loading states
- Recommendation approval flows
- Error recovery scenarios

##### Error Handling Tests:

- Network failures
- API errors (4xx, 5xx)
- File corruption scenarios
- Authentication failures

#### 6. Mock Strategy:

- **API Mocking**: MSW for realistic HTTP mocking
- **File Mocking**: Mock File API for upload tests
- **Chart Mocking**: Mock Recharts components for faster tests
- **Date Mocking**: Mock date-fns for consistent time-based tests

#### 7. Performance Testing:

- Large transaction dataset rendering
- Chart performance with extensive data
- File upload progress tracking
- Memory usage during analysis

#### 8. Accessibility Testing:

- Screen reader compatibility
- Keyboard navigation
- Focus management
- Color contrast validation

### Test Configuration Files:

- `vitest.config.ts` (already exists)
- `src/test/setup/setupTests.ts` - Global test setup
- `src/test/utils/test-utils.tsx` - Custom render utilities
- `src/test/__mocks__/` - Mock implementations

### Test Commands:

```bash
npm run test           # Run all tests
npm run test:ui        # Run with Vitest UI
npm run test:coverage  # Generate coverage reports
npm run test:ci        # CI mode (no watch)
```

### Coverage Targets:

- **Components**: >90% coverage
- **Hooks**: >95% coverage
- **Services**: >90% coverage
- **Utils**: >95% coverage
- **Overall**: >85% coverage

## Performance Considerations

### Code Splitting:

- Lazy load pages with React.lazy()
- Dynamic imports for large components
- Separate chunks for charts and heavy libraries

### Optimization:

- Memoization for expensive calculations
- Virtual scrolling for large transaction lists
- Debounced search and filters
- Image optimization for reports

### Caching:

- React Query for API response caching
- Local storage for user preferences
- Service worker for offline functionality

## Security Implementation

### Authentication:

- JWT token management
- Secure token storage
- Auto-refresh mechanism
- Route-based access control

### Data Protection:

- Input sanitization
- XSS prevention
- Secure file upload validation
- API request encryption

## Development Phases

### Phase 1: Foundation (Week 1-2)

- Authentication system
- Layout and navigation
- Basic routing
- Dashboard with mock data

### Phase 2: Core Features (Week 3-4)

- File upload functionality
- Statement parsing integration
- Transaction analysis page
- Basic visualization

### Phase 3: Intelligence (Week 5-6)

- Recommendations engine integration
- Advanced analytics
- Report generation
- Export functionality

### Phase 4: Polish (Week 7-8)

- Admin features
- Advanced filtering
- Performance optimization
- Comprehensive testing

### Phase 5: Production Ready (Week 9-10)

- Security hardening
- Error handling
- Accessibility improvements
- Documentation

This implementation plan provides a structured approach to building the Treasury Solutions Application with modern React practices, comprehensive testing, and scalable architecture.
