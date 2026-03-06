import { useState, useEffect } from 'react'

function Game() {
    const [ image, setImage ] = useState({})
    const [ items, setItems ] = useState([])

    let timeout = false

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
        if (i.found) return false
        if (x > i.x - 30 && x < i.x + 30
        && y > i.y - 30 && y < i.y + 30) return true
        return false
    }

    function handleClick(event) {
        const x = event.pageX
        const y = event.pageY
        const item = items.find(i => findItem(x, y, i))
        if (item === undefined) return
        item.found = true
        const div = document.querySelector('.result')
        const header = div.querySelector('h2')
        header.textContent = `You found ${item.name}!`
        div.classList.add('result-animate')
        if (timeout !== false) {
            clearTimeout(timeout)
        }
        timeout = setTimeout(() => {
            div.classList.remove('result-animate')
            timeout = false
        }, 2000);
    }

    return (
        <>
        <div className='result'><h2>Found anything yet?</h2></div>
        <img src={image.url} alt='' onClick={handleClick} className='image' />
        </>
    )
}

export default Game