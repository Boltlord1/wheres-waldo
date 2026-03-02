function Game() {

    const characters = [
        { name: 'Waldo', x: 2560, y: 1340 },
        { name: 'Wilma', x: 3030, y: 430 },
        { name: 'The Wizard', x: 350, y: 1420 },
        { name: 'Odlaw', x: 3270, y: 1200 }
    ]

    function findCharacter(x, y, c) {
        if (x > c.x - 30 && x < c.x + 30
        && y > c.y - 30 && y < c.y + 30) return true
        else return false
    }

    function logCoordinates(event) {
        const x = event.pageX
        const y = event.pageY
        console.log(x)
        console.log(y)
        const character = characters.find(c => findCharacter(x, y, c))
        if (character === undefined) return
        console.log(`You found ${character.name}!`)
    }

    return (
        <img src='https://i.imgur.com/91qfVY7.jpeg' alt='' onClick={logCoordinates} className='image' />
    )
}

export default Game