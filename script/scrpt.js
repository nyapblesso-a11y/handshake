const number = document.getElementById('number')
const button = document.getElementById('button')
const handshake = document.getElementById('handshake')

const actions = [
  ['0001', 'winks', 1],
  ['0010', 'double blink', 2],
  ['0100', 'close your eyes', 4],
  ['1000', 'jump', 8]
]

button.addEventListener('click', function () {
  const Number = parseInt(number.value)
  if (isNaN(Number) || Number < 0) {
    alert('Please enter a positive integer')
    return
  }

  const shakehands = []
  let binary = Number.toString(2)
  let reverse = false

  if (binary.length > 4 && binary[binary.length - 5] === '1') {
    reverse = true
    binary = binary.slice(0, -4)
  }

  for (let i = binary.length; i >= 0; i--) {
    if (binary[i] === '1') {
      switch (binary.length - 1 - i) {
        case 0:
          shakehands.push(actions[0][1])
          break
        case 1:
          shakehands.push(actions[1][1])
          break
        case 2:
          shakehands.push(actions[2][1])
          break
        case 3:
          shakehands.push(actions[3][1])
          break
      }
    }
  }
  if (reverse) {
    shakehands.reverse()
  }
  handshake.innerText = shakehands.join(' , ')
})
