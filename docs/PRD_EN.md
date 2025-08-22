
# Enneagram Website PRD (Product Requirements Document)

## 1. Product Overview
A web platform offering Enneagram personality type testing and community features. It provides users with a space to discover their personality type, communicate with people of the same type, and deepen their understanding of the Enneagram.

## 2. Tech Stack
- **Frontend Framework:** Vue.js 3 + Nuxt.js 3  
- **UI/Styling:** Tailwind CSS  
- **State Management:** Pinia  
- **UI Components:** shadcn-nuxt, reka-ui  
- **Icons:** Lucide Vue  

## 3. Core Features

### 3.1 Main Page – Chatbot Interface
- **Key Features**
  - Interactive UI for user engagement
  - Provides responses to Enneagram-related questions
  - Initial guidance to help users identify their personality type
- **UI/UX Requirements**
  - Mobile-friendly chat interface
  - Message bubble design
  - Predefined buttons/options for quick replies
  - Natural conversational flow

### 3.2 Side Navigation
- **Components**
  - Link to Enneagram Test
  - Link to Community Board
  - Link to Enneagram Overview Page
  - User Profile/Settings (optional)
- **UI/UX Requirements**
  - Responsive design (hamburger menu on mobile)
  - Highlight current page
  - Clean and intuitive icon usage

### 3.3 Enneagram Test Page
- **Key Features**
  - Structured personality type test
  - Save and share test results
  - Detailed result analysis and explanations
- **UI/UX Requirements**
  - Display test progress
  - Easy input on mobile devices
  - Visual representation of results (charts, graphs, etc.)

### 3.4 Community Page
- **Key Features**
  - Type-specific boards
  - Posting, commenting, and liking features
  - Filter posts by type
- **UI/UX Requirements**
  - Efficient post list layout
  - Intuitive post writing interface
  - Responsive grid layout

### 3.5 Enneagram Overview Page
- **Key Features**
  - Detailed descriptions of the 9 personality types
  - Characteristics, strengths, and weaknesses of each type
  - Explanation of inter-type relationships
- **UI/UX Requirements**
  - Visual diagrams
  - Easy navigation
  - Readable typography

## 4. Technical Requirements

### 4.1 Performance
- First Contentful Paint (FCP) < 1.5 seconds  
- Time to Interactive (TTI) < 3 seconds  
- Optimized for mobile devices

### 4.2 Responsive Design
- Breakpoints:
  - Mobile: < 640px
  - Tablet: 640px - 1024px
  - Desktop: > 1024px

### 4.3 Accessibility
- WCAG 2.1 compliance
- Keyboard navigation support
- Screen reader compatibility

### 4.4 Security
- Encryption of user data
- Protection against XSS
- CSRF protection

## 5. Future Scalability
- Multilingual support
- Social login integration
- Real-time chat functionality
- Educational content on the Enneagram
- Connection to professional counseling services

## 6. Success Metrics
- Monthly Active Users (MAU)
- Test completion rate
- Community engagement (posts, comments)
- Average session duration
- Return visit rate

This PRD outlines the foundational direction of the project and may be refined or updated during the development process. Integration with backend APIs will be defined separately.
