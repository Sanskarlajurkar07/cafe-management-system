# Bugfix Requirements Document

## Introduction

The cafe management application fails to connect to the backend API when deployed to production or any non-local environment. This occurs because all API endpoints in the React frontend service files are hardcoded to "http://localhost:8088", preventing the application from functioning in deployed environments. This bugfix addresses the hardcoded URL issue by implementing environment-based API configuration.

**Affected Components:**
- LoginService.js (2 hardcoded URLs)
- MealService.js (15+ hardcoded URLs)
- MealTypeService.js (4 hardcoded URLs)
- UserService.js (10+ hardcoded URLs)

## Bug Analysis

### Current Behavior (Defect)

1.1 WHEN the application is deployed to a production environment THEN all API calls fail because they attempt to connect to "http://localhost:8088" instead of the production backend URL

1.2 WHEN the application is deployed to any non-local environment (staging, testing, production) THEN the frontend cannot communicate with the backend API due to hardcoded localhost URLs

1.3 WHEN a developer attempts to test the deployed application THEN they encounter network errors because the frontend tries to reach localhost:8088 which is not accessible from the deployed environment

1.4 WHEN LoginService.js makes login or logout requests in a deployed environment THEN the requests fail because both endpoints use "http://localhost:8088/api/login" and "http://localhost:8088/api/logout"

1.5 WHEN MealService.js makes any of its 15+ API calls in a deployed environment THEN all meal-related operations fail due to hardcoded localhost URLs

1.6 WHEN MealTypeService.js makes any of its 4 API calls in a deployed environment THEN all meal type operations fail due to hardcoded localhost URLs

1.7 WHEN UserService.js makes any of its 10+ API calls in a deployed environment THEN all user-related operations fail due to hardcoded localhost URLs

### Expected Behavior (Correct)

2.1 WHEN the application is deployed to a production environment THEN all API calls SHALL use the production backend URL configured for that environment

2.2 WHEN the application is deployed to any non-local environment (staging, testing, production) THEN the frontend SHALL dynamically determine and use the correct backend API base URL for that environment

2.3 WHEN a developer runs the application locally THEN the frontend SHALL use "http://localhost:8088" as the API base URL

2.4 WHEN the application is built for production THEN the frontend SHALL use an environment-specific API base URL (e.g., from environment variables or configuration)

2.5 WHEN LoginService.js makes login or logout requests THEN it SHALL use the dynamically configured API base URL instead of hardcoded localhost

2.6 WHEN MealService.js makes any API calls THEN it SHALL use the dynamically configured API base URL for all 15+ endpoints

2.7 WHEN MealTypeService.js makes any API calls THEN it SHALL use the dynamically configured API base URL for all 4 endpoints

2.8 WHEN UserService.js makes any API calls THEN it SHALL use the dynamically configured API base URL for all 10+ endpoints

### Unchanged Behavior (Regression Prevention)

3.1 WHEN the application runs in local development mode THEN it SHALL CONTINUE TO connect to "http://localhost:8088" for API calls

3.2 WHEN any service method is called with the same parameters THEN it SHALL CONTINUE TO make the same HTTP request (GET, POST, PUT, DELETE) to the same endpoint path (e.g., "/api/login", "/api/meal/getAllMeals")

3.3 WHEN TokenService.setTokenInHeader() is called before an API request THEN it SHALL CONTINUE TO set the JWT token in the request headers

3.4 WHEN axios is used to make HTTP requests THEN it SHALL CONTINUE TO use the same axios configuration and interceptors

3.5 WHEN MealService.createMeal() is called THEN it SHALL CONTINUE TO send multipart/form-data with the correct Content-Type header

3.6 WHEN any service method returns a response THEN it SHALL CONTINUE TO return the same axios response object structure

3.7 WHEN API endpoints require authentication THEN they SHALL CONTINUE TO require and validate JWT tokens in the same manner

3.8 WHEN the backend server runs on port 8088 THEN the local development environment SHALL CONTINUE TO connect to that port
