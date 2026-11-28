import { useEffect, useState } from 'react'
import { DEFAULT_CATEGORIES, renameLegacyCategory } from '../utils/defaultCategories'
import { onDataReplaced } from '../utils/dataEvents'

function useCategories() {
    // estado inicial do localStorage
    const [categories, setCategories] = useState(() => {
        const data = localStorage.getItem('categories')
        return data ? JSON.parse(data).map(renameLegacyCategory) : DEFAULT_CATEGORIES
    })

    useEffect(() => {
        localStorage.setItem('categories', JSON.stringify(categories))
    }, [categories])

    useEffect(() => onDataReplaced(() => {
        const data = localStorage.getItem('categories')
        setCategories(data ? JSON.parse(data).map(renameLegacyCategory) : DEFAULT_CATEGORIES)
    }), [])

    // função addCategory
    function addCategory(category) {
        const newCategory = { ...category, id: Date.now().toString() }
        setCategories(prevCategories => [...prevCategories, newCategory])
    }

    // função removeCategory (só se !isDefault)
    function removeCategory(id) {
        setCategories(prevCategories => prevCategories.filter(category => category.id !== id || category.isDefault))
    }

    function updateCategory(id, updatedCategory) {
        setCategories(prev => prev.map(cat =>
            cat.id === id ? { ...cat, ...updatedCategory } : cat
        ))
    }

    return { categories, addCategory, updateCategory, removeCategory }
}

export default useCategories