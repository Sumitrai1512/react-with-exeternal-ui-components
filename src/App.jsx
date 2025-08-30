import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import FeedbackForm from "./components/FeedbackForm";
import ImageSlideshow from "./components/ImageSlideshow";
import TodoList from "./components/TodoList";

export default function App() {
  return (
    <div className="p-6 space-y-10">
      <h1 className="text-2xl font-bold mb-4 text-center">Mini Apps with shadcn/ui</h1>
      <FeedbackForm />
      <ImageSlideshow />
      <TodoList />
    </div>
  );
}
