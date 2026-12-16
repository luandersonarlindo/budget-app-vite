import { useEffect, useState } from 'react'
import { DEFAULT_CATEGORIES, renameLegacyCategory } from '../utils/defaultCategories'
import { onDataReplaced } from '../utils/dataEvents'
import { readStoredJSON, writeJSON } from '../utils/storage'

function useCategories() {
    // estado inicial do localStorage
    const [categories, setCategories] = useState(() => {
        const data = readStoredJSON('categories', undefined)
        return data === undefined ? DEFAULT_CATEGORIES : data.map(renameLegacyCategory)
    })

    useEffect(() => {
        writeJSON('categories', categories)
    }, [categories])

    useEffect(() => onDataReplaced(() => {
        const data = readStoredJSON('categories', undefined)
        setCategories(data === undefined ? DEFAULT_CATEGORIES : data.map(renameLegacyCategory))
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