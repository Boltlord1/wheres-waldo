import { useState, useEffect } from 'react'
import { Link, useParams } from 'react-router'

function Game() {
    const { id } = useParams()
    const [ image, setImage ] = useState({})
    const [ items, setItems ] = useState([])

    let coordinates = [0, 0]
    let timeout = false

    useEffect(() => {
        async function fetchData() {
            const response = await fetch(`http://localhost:3000/image/${id}`)
            const json = await response.json()
            setImage(json.image)
            setItems(json.items)
        }
        fetchData()
    }, [])

    async function clickImage(event) {
        coordinates = [event.pageX, event.pageY]
        const list = document.querySelector('.select')
        list.classList.add('display')
        list.style.left = `${event.clientX}px`
        list.style.top = `${event.clientY}px`
    }

    async function verifyClick(event, item) {
        const [ x, y ] = coordinates
        const response = await fetch(`http://localhost:3000/image/${id}`, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ x, y, item: item.id })
        })
        const json = await response.json()
        const list = document.querySelector('.select')
        list.classList.remove('display')
        if (json === false) return
        const header = document.querySelector('.result')
        header.textContent = `You found ${item.name}!`
        header.classList.add('animate')
        if (timeout !== false) clearTimeout(timeout)
        timeout = setTimeout(() => {
            header.classList.remove('animate')
            timeout = false
        }, 3000)
    }

    return (
        <>
        <Link to='/' className='return'>Return</Link>
        <h2 className='result'>Found anything yet?</h2>
        <div className='select'>
            {items.map((item) => <button key={item.id} onClick={(e) => verifyClick(e, item)}>{item.name}</button>)}
        </div>
        <img src={image.url} alt='' onClick={clickImage} className='image' />
        </>
    )
}

export default Game