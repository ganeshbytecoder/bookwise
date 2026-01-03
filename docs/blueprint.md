# **App Name**: BookWise AI

## Core Features:

- Book Grid Display: Display books in a responsive grid layout, showing cover image, title, and author using FlatList.
- Book Details & Summary: A screen displaying book details and a collapsible summary with key takeaways.
- AI Book Mentor Chat: Chat interface for discussing books with an AI 'Book Mentor'.
- Initial AI Message: AI sends a proactive opening message suggesting discussion topics (thesis, chapters, etc.) for the current book, serving as a tool to guide discussion.
- LLM Integration: Mock API call function to simulate interaction with an LLM. Includes passing the book title as context.
- Message History: State management for message history, maintaining separate histories for each book using useState.
- Navigation: Screen-to-screen navigation using @react-navigation/native and stack-navigation.

## Style Guidelines:

- Primary color: Deep purple (#6750A4) for an intellectual and sophisticated feel.
- Background color: Dark gray (#121212) for a modern, dark-mode aesthetic.
- Accent color: Lavender (#EADDFF) to highlight key elements and call to action buttons.
- Body and headline font: 'Inter', a grotesque-style sans-serif, providing a modern and neutral look, suitable for both headlines and body text.
- Use minimalist icons for navigation and interactive elements.
- Implement rounded corners and subtle shadows for book covers and UI cards.
- Subtle animations when loading books or new messages.