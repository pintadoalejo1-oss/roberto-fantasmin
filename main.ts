input.onButtonPressed(Button.A, function () {
	
})
input.onGesture(Gesture.TiltRight, function () {
    basic.showLeds(`
        . . . . .
        # . . . .
        # . . . .
        # . . . .
        # . . . .
        `)
    basic.showLeds(`
        # . . . .
        . # . . .
        # # . . .
        # # . . .
        . # . . .
        `)
    basic.showLeds(`
        # # . . .
        # . # . .
        # # # . .
        # # # . .
        # . # . .
        `)
    basic.showLeds(`
        # # # . .
        . # . # .
        # # # # .
        # # # # .
        . # . # .
        `)
    basic.showIcon(IconNames.Ghost)
})
input.onGesture(Gesture.Shake, function () {
    basic.showLeds(`
        . . . . .
        . . . . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.showLeds(`
        . . . . .
        . . # . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.showLeds(`
        . . # . .
        . . # . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.showLeds(`
        . . # # .
        . . # . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.showLeds(`
        . # # # .
        . . # . .
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.showLeds(`
        . # # # .
        . . # . #
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.showLeds(`
        . # # # .
        # . # . #
        . . # . .
        . . . . .
        . . . . .
        `)
    basic.showLeds(`
        . # # # .
        # . # . #
        . # # . .
        . . . . .
        . . . . .
        `)
    basic.showLeds(`
        . # # # .
        # . # . #
        . # # # .
        . . . . .
        . . . . .
        `)
    basic.showLeds(`
        . # # # .
        # . # . #
        # # # # .
        . . . . .
        . . . . .
        `)
    basic.showLeds(`
        . # # # .
        # . # . #
        # # # # #
        . . . . .
        . . . . .
        `)
    basic.showLeds(`
        . # # # .
        # . # . #
        # # # # #
        # . . . .
        . . . . .
        `)
    basic.showLeds(`
        . # # # .
        # . # . #
        # # # # #
        # . . . .
        # . . . .
        `)
    basic.showLeds(`
        . # # # .
        # . # . #
        # # # # #
        # . . . #
        # . . . .
        `)
    basic.showLeds(`
        . # # # .
        # . # . #
        # # # # #
        # . . . #
        # . . . #
        `)
    basic.showLeds(`
        . # # # .
        # . # . #
        # # # # #
        # # . . #
        # . . . #
        `)
    basic.showLeds(`
        . # # # .
        # . # . #
        # # # # #
        # # # . #
        # . . . #
        `)
    basic.showLeds(`
        . # # # .
        # . # . #
        # # # # #
        # # # # #
        # . . . #
        `)
    basic.showLeds(`
        . # # # .
        # . # . #
        # # # # #
        # # # # #
        # . # . #
        `)
})
input.onGesture(Gesture.TiltLeft, function () {
    basic.showIcon(IconNames.Ghost)
    basic.showLeds(`
        # # # . .
        . # . # .
        # # # # .
        # # # # .
        . # . # .
        `)
    basic.showLeds(`
        # # . . .
        # . # . .
        # # # . .
        # # # . .
        # . # . .
        `)
    basic.showLeds(`
        # . . . .
        . # . . .
        # # . . .
        # # . . .
        . # . . .
        `)
    basic.showLeds(`
        . . . . .
        # . . . .
        # . . . .
        # . . . .
        # . . . .
        `)
    basic.clearScreen()
})
basic.showIcon(IconNames.Ghost)
