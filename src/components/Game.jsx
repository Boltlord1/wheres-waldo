import { useState, useEffect } from 'react'

function Game() {
    const [ image, setImage ] = useState({})
    const [ items, setItems ] = useState([{}])

    useEffect(() => {
        async function fetchData() {
            const response = await fetch('http://localhost:3000/image/alibaba')
            const json = await response.json()
            setImage(json.image)
            setItems(json.items)
        }
        fetchData()
    }, [])

    function findItem(x, y, i) {
        if (x > i.x - 30 && x < i.x + 30
        && y > i.y - 30 && y < i.y + 30) return true
        else return false
    }

    function handleClick(event) {
        const x = event.pageX
        const y = event.pageY
        const item = items.find(i => findItem(x, y, i))
        if (item === undefined) return
    }

    return (
        <img src={image.url} alt='' onClick={handleClick} className='image' />
    )
}

export default Game