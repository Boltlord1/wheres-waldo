import { useState, useEffect } from 'react'
import { Link } from 'react-router'

const API_URL = import.meta.env.VITE_API_URL
function Index() {
    const [ images, setImages ] = useState([])
    const [ reference, setRef ] = useState('')

    useEffect(() => {
        async function fetchImages() {
            const response = await fetch(`${API_URL}/image`)
            const json = await response.json()
            setImages(json.images)
            setRef(json.reference)
        }
        fetchImages()
    }, [])

    return (
        <>
        <header>
            <h1 className='header'>Where's Waldo?</h1>
        </header>
        <main>
            <div className='reference'>
                <img src={reference} alt='characters' />
                <h2>This is what you're looking for in each scene</h2>
            </div>
            <div className='scenes'>
                <h2>Scenes</h2>
                <div className='links'>
                    {images.map((image) => <Link key={image.id} to={`/${image.id}`} className='link'>
                        <img src={image.url} alt='' />
                        <h3>{image.name}</h3>
                    </Link>)} 
                </div>
            </div>
        </main>
        </>
    )
}

export default Index