# Contributing to NeuroWeave

Thank you for your interest in contributing to NeuroWeave! This document provides guidelines and information for contributors.

## 🎯 **Getting Started**

### Prerequisites
- Node.js 18+ and npm 9+
- Git for version control
- Basic understanding of JavaScript/TypeScript, React, and Node.js

### Setup Development Environment
```bash
# Fork the repository on GitHub
# Clone your fork
git clone https://github.com/YOUR_USERNAME/NeuroWeave.git
cd NeuroWeave

# Install dependencies
npm run setup

# Start development servers
npm run dev

# Run tests
npm test
```

## 🤝 **How to Contribute**

### 1. **Find an Issue**
- Check the [Issues](https://github.com/avisikta17pal/NeuroWeave/issues) page
- Look for issues labeled `good first issue` or `help wanted`
- Comment on the issue to let others know you're working on it

### 2. **Create a Branch**
```bash
git checkout -b feature/your-feature-name
# or
git checkout -b fix/issue-description
```

### 3. **Make Changes**
- Write clean, readable code
- Follow existing code style and conventions
- Add tests for new functionality
- Update documentation as needed

### 4. **Test Your Changes**
```bash
# Run all tests
npm test

# Run linting
npm run lint

# Test the demo functionality
npm run test:demo
```

### 5. **Submit a Pull Request**
- Push your branch to your fork
- Create a Pull Request with a clear title and description
- Reference any related issues
- Wait for review and address feedback

## 📋 **Contribution Areas**

### 🤖 **AI Agents**
- Develop new specialized agents (healthcare, fintech, education)
- Improve existing agent logic and outputs
- Add industry-specific templates and data

### 🎨 **Frontend Development**
- Enhance UI/UX components
- Improve accessibility (WCAG compliance)
- Add new visualizations and animations
- Optimize performance

### ⚙️ **Backend Development**
- Improve API endpoints and middleware
- Add new services and utilities
- Enhance security and monitoring
- Optimize database operations

### 🔌 **Integrations**
- Third-party API integrations
- Deployment platform connectors
- Analytics and monitoring tools
- External service adapters

### 📚 **Documentation**
- API documentation
- User guides and tutorials
- Code comments and examples
- Architecture documentation

### 🧪 **Testing**
- Unit tests for components and services
- Integration tests for API endpoints
- End-to-end tests for user workflows
- Performance and load testing

## 🎨 **Code Style Guidelines**

### JavaScript/TypeScript
- Use ES6+ features and modern syntax
- Follow consistent naming conventions (camelCase for variables, PascalCase for components)
- Add JSDoc comments for functions and classes
- Use TypeScript types where applicable

### React Components
- Use functional components with hooks
- Keep components small and focused
- Use proper prop types and default values
- Follow accessibility best practices

### CSS/Styling
- Use TailwindCSS utility classes
- Follow the existing design system
- Ensure responsive design
- Test across different browsers

### API Development
- Use RESTful conventions
- Include proper error handling
- Add input validation and sanitization
- Document endpoints with examples

## 🧪 **Testing Guidelines**

### Unit Tests
- Test individual functions and components
- Mock external dependencies
- Aim for high code coverage
- Use descriptive test names

### Integration Tests
- Test API endpoints with real requests
- Test component interactions
- Verify data flow between services
- Test error scenarios

### End-to-End Tests
- Test complete user workflows
- Verify UI interactions
- Test across different browsers
- Include accessibility testing

## 📝 **Commit Message Format**

Use conventional commit format:
```
type(scope): description

[optional body]

[optional footer]
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting, etc.)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Examples:**
```
feat(agents): add healthcare-specific product agent
fix(api): resolve startup generation timeout issue
docs(readme): update installation instructions
```

## 🐛 **Bug Reports**

When reporting bugs, please include:
- Clear description of the issue
- Steps to reproduce
- Expected vs actual behavior
- Environment details (OS, Node.js version, browser)
- Screenshots or error logs if applicable

## 💡 **Feature Requests**

For feature requests, please provide:
- Clear description of the proposed feature
- Use case and benefits
- Possible implementation approach
- Any relevant examples or mockups

## 🔒 **Security**

If you discover a security vulnerability, please:
- **DO NOT** create a public issue
- Email the maintainer directly via LinkedIn
- Provide detailed information about the vulnerability
- Allow time for the issue to be addressed before disclosure

## 📄 **License**

By contributing to NeuroWeave, you agree that your contributions will be licensed under the MIT License.

## 🙏 **Recognition**

Contributors will be recognized in:
- README.md contributors section
- Release notes for significant contributions
- Special mentions for outstanding contributions

## 📞 **Getting Help**

If you need help or have questions:
- Check existing documentation
- Search through existing issues
- Create a new issue with the `question` label
- Reach out via LinkedIn for complex discussions

## 🎉 **Thank You**

Your contributions help make NeuroWeave better for everyone. Whether it's code, documentation, bug reports, or feature suggestions, every contribution is valuable and appreciated!

---

*Happy coding! 🚀*