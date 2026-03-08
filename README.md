# 🎯 React useRef Hook - Interview Preparation App

A comprehensive React application designed to help you master the `useRef` hook for technical interviews.

## 📚 What You'll Learn

This app covers **7 essential useRef concepts**:

1. **Focus Input** - Direct DOM element access and manipulation
2. **Previous Value** - Storing and comparing previous state values
3. **Timer/Interval** - Managing timers without causing re-renders
4. **useRef vs useState** - Critical comparison for interviews
5. **DOM Measurement** - Getting element dimensions and positions
6. **Video Controller** - Controlling media elements imperatively
7. **Uncontrolled Form** - Alternative form handling approach

## 🚀 Getting Started

### Installation

```bash
npm install
```

### Run Development Server

```bash
npm run dev
```

Then open [http://localhost:5173](http://localhost:5173) in your browser.

### Build for Production

```bash
npm run build
```

## 💡 Key Interview Concepts

### What is useRef?

`useRef` returns a mutable ref object whose `.current` property is initialized to the passed argument. The returned object will persist for the full lifetime of the component.

```javascript
const refContainer = useRef(initialValue);
```

### useRef vs useState

| Feature | useRef | useState |
|---------|--------|----------|
| Re-renders | ❌ No | ✅ Yes |
| Use case | Internal data, DOM refs | UI display data |
| Mutability | Mutable `.current` | Immutable |
| Update timing | Synchronous | Asynchronous |

### Common Use Cases

1. **Accessing DOM elements**
   ```javascript
   const inputRef = useRef(null);
   inputRef.current.focus();
   ```

2. **Storing mutable values**
   ```javascript
   const countRef = useRef(0);
   countRef.current += 1; // No re-render
   ```

3. **Keeping previous values**
   ```javascript
   const prevValueRef = useRef();
   useEffect(() => {
     prevValueRef.current = value;
   }, [value]);
   ```

4. **Managing timers**
   ```javascript
   const intervalRef = useRef();
   intervalRef.current = setInterval(...);
   clearInterval(intervalRef.current);
   ```

## 🎓 Interview Questions Covered

- When should you use useRef vs useState?
- How do you access DOM elements in React?
- What's the difference between controlled and uncontrolled components?
- How do you store a value that persists between renders without causing re-renders?
- How do you clean up intervals/timeouts in React?
- What does useRef return?
- Does changing ref.current trigger a re-render?

## 🛠️ Technologies Used

- **React 18** - Latest React features
- **Vite** - Fast development build tool
- **CSS3** - Modern styling with animations

## 📖 Project Structure

```
src/
├── App.jsx                     # Main application with tab navigation
├── components/
│   ├── FocusInput.jsx         # DOM manipulation example
│   ├── PreviousValue.jsx      # Storing previous values
│   ├── TimerExample.jsx       # Timer management
│   ├── RefVsState.jsx         # useRef vs useState comparison
│   ├── DomMeasurement.jsx     # Measuring elements
│   ├── VideoPlayer.jsx        # Media control
│   └── UncontrolledForm.jsx   # Form handling
├── App.css                     # Styling
└── main.jsx                    # Entry point
```

## 🌟 Features

- ✅ 7 interactive examples with live demos
- ✅ Theory explanations for each concept
- ✅ Interview tips and best practices
- ✅ Code snippets showing proper usage
- ✅ Visual comparisons and animations
- ✅ Responsive design for all devices
- ✅ Clean, professional UI

## 📝 Notes for Interviews

### Remember These Key Points:

1. **useRef doesn't cause re-renders** - This is the #1 difference from useState
2. **Perfect for DOM access** - Use it like document.getElementById()
3. **Mutable and synchronous** - Changes to .current happen immediately
4. **Persists across renders** - Same ref object for component lifetime
5. **Common for timers** - Store interval/timeout IDs
6. **File inputs must be uncontrolled** - Security reasons

### When to Use What:

- **useState**: Data that affects the UI
- **useRef**: Data that doesn't affect the UI or DOM references
- **Controlled components**: When you need validation, formatting
- **Uncontrolled components**: Simple forms, file inputs, legacy integration

## 🤝 Contributing

Feel free to fork and enhance this learning resource!

## 📄 License

MIT License - Feel free to use for learning and interview preparation.

---

**Good luck with your React interviews! 🚀**

Remember: Practice with this app, understand the concepts deeply, and you'll ace those useRef questions!
