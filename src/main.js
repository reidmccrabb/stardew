import './style.css'
import { Game } from './game/Game.js'

document.querySelector('#app').innerHTML = `
  <canvas id="gameCanvas"></canvas>
  <div id="ui-layer">
    <div class="instructions">
      WASD/Arrows to Move | E to Interact
    </div>
  </div>
`

const canvas = document.querySelector('#gameCanvas')
// Resize canvas to fit window or fixed size
canvas.width = 960 // 20 cols * 48
canvas.height = 720 // 15 rows * 48

const game = new Game(canvas)
game.start()
