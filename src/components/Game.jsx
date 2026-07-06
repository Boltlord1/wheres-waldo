import { useState, useEffect } from 'react'
import { Link, useParams, useNavigate } from 'react-router'

const API_URL = import.meta.env.VITE_API_URL
function Game() {
    const { id } = useParams()
    const [ uuid, setUuid ] = useState('')
    const [ image, setImage ] = useState({})
    const [ items, setItems ] = useState([])
    const [ time, setTime ] = useState('0s')

    const navigate = useNavigate()
    let coordinates = [0, 0]
    let timeout = false

    useEffect(() => {
        async function createSession() {
            const response = await fetch(`${API_URL}/session/${id}`, { method: 'POST' })
            const json = await response.json()
            setUuid(json)
        }
        async function fetchData() {
            const response = await fetch(`${API_URL}/image/${id}`)
            const json = await response.json()
            setImage(json.image)
            setItems(json.items)
        }
        createSession()
        fetchData()
    }, [])

    async function clickImage(event) {
        coordinates = [event.pageX, event.pageY]
        const list = document.querySelector('.select')
        list.classList.add('display')
        list.style.left = `calc(${event.clientX}px - 60px)`
        list.style.top = `calc(${event.clientY}px - 150px)`
    }

    async function verifyClick(event, item) {
        const [ x, y ] = coordinates
        const list = document.querySelector('.select')
        list.classList.remove('display')
        const response = await fetch(`${API_URL}/session`, {
            method: 'PUT',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ x, y, item: item.id, uuid })
        })
        const json = await response.json()
        if (json.result < 2) return
        if (json.result === 3) {
            const form = document.querySelector('.form')
            form.classList.add('display')
            setTime(`${Math.floor(json.time / 1000)}s`)
            return
        }
        const header = document.querySelector('.result')
        header.textContent = `You found ${item.name}!`
        header.classList.add('animate')
        if (timeout !== false) clearTimeout(timeout)
        timeout = setTimeout(() => {
            header.classList.remove('animate')
            timeout = false
        }, 3000)
    }

    async function submitForm(event) {
        event.preventDefault()
        const formData = new FormData(event.target)
        const user = formData.get('username')
        await fetch(`${API_URL}/session`, {
            method: 'POST',
            headers: { 'content-type': 'application/json' },
            body: JSON.stringify({ uuid, user })
        })
        navigate('/')
    }

    return (
        <>
        <Link to='/' className='return box'>Return</Link>
        <h2 className='result box'>Found anything yet?</h2>
        <div className='select box'>
            {items.map((item) => <button key={item.id} onClick={(e) => verifyClick(e, item)}>{item.name}</button>)}
        </div>
        <form className='form box' onSubmit={submitForm}>
            <h2>You won in {time}!</h2>
            <label htmlFor='username'>Enter your name:</label>
            <input type='text' name='username' id='username' />
            <button type='submit'>Submit</button>
        </form>
        <img src={image.url} alt='' onClick={clickImage} className='image' />
        </>
    )
}

export default Game