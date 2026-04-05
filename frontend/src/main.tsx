import { StrictMode } from "react"
import ReactDOM from "react-dom/client"
import { BrowserRouter, Route, Routes } from "react-router"

import "@/index.css"
import { ThemeProvider } from "@/components/theme-provider.tsx"
import { Login } from "@/pages/auth/Login.tsx"

const root = document.getElementById("root")

ReactDOM.createRoot(root!).render(
  <BrowserRouter>
    <StrictMode>
      <ThemeProvider>
        <Routes>
          <Route index element={<Login />} />
        </Routes>
      </ThemeProvider>
    </StrictMode>
  </BrowserRouter>
)
