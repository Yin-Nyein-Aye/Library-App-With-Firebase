import { useContext } from 'react'
import { ThemeContext } from '../contexts/themeContext'

export default function useTheme() {
    let contexts = useContext(ThemeContext)
    
    if(contexts === undefined) {
        new Error('ThemeContext shoud use in ThemeContextAPI');
    }    
    return contexts;
}
