import { createContext, useState } from "react"

const [theme,setTheme] = useState("DarkMode")

export const ThemeContextDefault = createContext()
const ThemeContext = ({children}) => {
  return (
    <div>
      <ThemeContextDefault.Provider value={[theme, setTheme]}>
        {children}
      </ThemeContextDefault.Provider>
    </div>
  )
}

export default ThemeContext
