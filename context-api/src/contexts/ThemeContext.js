import {createContext,useContext,useState,useEffect} from 'react'

const ThemeContext=createContext();

const defaultTheme=localStorage.getItem("theme") || "light";

export const ThemeContextProvider=({children})=>{
    const[theme,setTheme]=useState(defaultTheme);
    useEffect(()=>{
        localStorage.setItem("theme",theme)
    },[theme])
     const toggleTheme= ()=>{
        setTheme((prev)=>(prev==="light"? "dark":"light"));
    }
    const values={
        theme,
        toggleTheme,
    };
    return <ThemeContext.Provider value={values} >
       {children}
      </ThemeContext.Provider>
}
export const useTheme=()=>{
    const context= useContext(ThemeContext);
    if(context===undefined){
        throw new Error("useTheme must be within a ThemeProvider");
    }
    return context;
}

