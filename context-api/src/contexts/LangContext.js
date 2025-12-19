import { createContext,useState,useContext } from "react";
const LangContext=createContext();
export const LangContextProvider= ({children})=>{
    const[lang,setLang]=useState("tr");
     /*
     const toggleLang= ()=>{
        setTheme((prev)=>(prev==="light"? "dark":"light"));
    }
     */
    const values={
        lang,
        setLang,
    }
    return <LangContext.Provider value={values}>
        {children}
    </LangContext.Provider>
}
export const useLang= ()=>{
     const context= useContext(LangContext);
        if(context===undefined){
            throw new Error("useTheme must be within a LangProvider");
        }
        return context;
}
