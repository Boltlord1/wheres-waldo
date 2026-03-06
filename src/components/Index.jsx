import { useState, useEffect } from 'react'
import { Link } from 'react-router'

function Index() {
    const [ images, setImages ] = useState([])

    useEffect(() => {
        async function fetchImages() {
            const response = await fetch('http://localhost:3000/image')
            const json = await response.json()
            setImages(json)
        }
        fetchImages()
    }, [])

    return (
        <>
        {images.map((image) => <Link key={image.id} to={`/${image.id}`}>{image.name}</Link>)}
        </>
    )
}

export default Index