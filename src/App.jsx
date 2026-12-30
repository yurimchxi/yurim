import { useState } from 'react'

function App() {
  const [count, setCount] = useState(0)

  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-6 bg-slate-50 p-6 text-center text-slate-900">
      <h1 className="text-4xl font-bold">React + Vite + Tailwind CSS</h1>
      <p className="text-slate-600">
        <code className="rounded bg-slate-200 px-1.5 py-0.5">src/App.jsx</code>
        를 수정하면 화면에 바로 반영됩니다. 최유림

      </p>
      <p className="text-slate-600">배화여자대학교</p>
      <button
        type="button"
        onClick={() => setCount((c) => c + 1)}
        className="rounded-lg bg-blue-600 px-5 py-2.5 font-medium text-white hover:bg-blue-700"
      >
        클릭 횟수: {count}
      </button>
    </main>
  )
}

export default App
