import React from 'react'
import {useTheme} from '../contexts/ThemeContext'
import {useLang} from '../contexts/LangContext';
function Footer() {
    const {lang}=useLang();
     const {theme,toggleTheme}=useTheme();
  return (
    <div>
      <hr/>
      Footer
      <div>Aktif Tema:{theme}</div>
      <div>Aktif Dil: {lang}</div>
      <button onClick={toggleTheme}>Change Theme</button>
    </div>
  )
}

export default Footer
