input.onButtonPressed(Button.A, function () {
    basic.showNumber(pasos)
})
input.onButtonPressed(Button.AB, function () {
    pasos = 0
    basic.showLeds(`
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        # # # # #
        `)
    basic.pause(500)
})
input.onButtonPressed(Button.B, function () {
    basic.showNumber(pasos * 0.5)
})
let pasos = 0
pasos = 0
basic.forever(function () {
    if (input.acceleration(Dimension.X) >= 0.7) {
        pasos += 1
        basic.showIcon(IconNames.StickFigure)
        basic.pause(500)
        basic.clearScreen()
    }
})
