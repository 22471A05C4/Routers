import React, { useMemo, useState } from 'react'
import { ThemeContext } from './CreateContext';

function ThemeProvider({children}) {
     const [theme,setTheme] =useState('dark');
     const value=useMemo(() =>({theme,setTheme}),[theme]);
    
  return (
    <ThemeContext.Provider value={{theme,setTheme}}>
        {children}
    </ThemeContext.Provider>
  )
}

export default ThemeProvider