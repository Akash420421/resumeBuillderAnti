# Professional Resume Builder

A modern, highly interactive web application designed to help users create, customize, and export professional resumes seamlessly. This platform provides a rich user interface with real-time previews, drag-and-drop section reordering, and direct PDF generation capabilities.

## What This Application Can Do

- **Real-Time Interactive Canvas**: Users can edit their details, work experience, education, and skills directly, seeing exactly how the final resume will look in real-time.
- **Drag-and-Drop Reordering**: Easily rearrange the order of sections (e.g., moving Education above Experience) using a smooth drag-and-drop interface.
- **Multiple Templates & Customization**: Supports various layouts and styling options to fit different industries and personal preferences.
- **Direct PDF Export**: Generates high-quality, pixel-perfect PDF versions of the resumes, ready for job applications.
- **Image Optimization**: Automatically optimizes profile pictures before adding them to the document to keep the final PDF lightweight.
- **Smooth Animations**: Enhances the user experience with fluid transitions when navigating panels or reordering items.

## Technologies Used

This project is built using modern web development standards and powerful libraries to ensure performance and maintainability:

- **Frontend Framework**: React 19 with TypeScript
- **Build Tool**: Vite
- **Styling**: Tailwind CSS v4 for utility-first responsive design
- **State Management**: Zustand for managing complex resume data and UI states globally
- **Drag & Drop Engine**: `@dnd-kit` for accessible and robust drag-and-drop interactions
- **Animations**: Framer Motion for UI transitions
- **PDF Generation**: `react-to-print` for converting the web DOM directly into printable formats
- **Icons**: Lucide React

## For Developers: Building Something Similar

If you are a developer looking to build a complex canvas-based application like a resume builder, here are some key takeaways and architectural choices used in this project:

1. **Global State is Crucial**: A resume builder has deeply nested data (e.g., `resume.experience[0].description`). Using **Zustand** allows you to update specific parts of the state without prop-drilling or causing unnecessary re-renders across the entire app.
2. **Handle Drag-and-Drop Carefully**: Complex sorting requires a robust library. **@dnd-kit** is highly recommended over older libraries because it handles complex nested sortables, is accessible by default, and works well with modern React.
3. **The PDF Export Strategy**: Generating PDFs manually via libraries like `pdfmake` or `jspdf` can be extremely tedious when dealing with custom fonts and layouts. This project uses **`react-to-print`**, which essentially leverages the browser's native print-to-PDF engine. You just style your components using CSS media queries (`@media print`) and the browser handles the layout perfectly.
4. **Component Architecture**: Keep your editor tools (Sidebar, Property Panel, Toolbar) strictly separated from the Canvas renderer. The Canvas should just be a "dumb" visual representation of the Zustand state, while the tools act as controllers that dispatch state updates.

---
*Note: This project is deployed as a live web application, hence local installation instructions have been omitted.*
