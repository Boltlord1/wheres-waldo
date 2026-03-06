import Index from './components/Index'
import Game from './components/Game'

export default [
    {
        path: '/',
        element: <Index />
    },
    {
        path: '/:id',
        element: <Game />
    }
]