input.onButtonPressed(Button.A, function () {
    player.change(LedSpriteProperty.X, -1)
})
input.onButtonPressed(Button.AB, function () {
    player.change(LedSpriteProperty.Y, 1)
})
input.onButtonPressed(Button.B, function () {
    player.change(LedSpriteProperty.X, 1)
})
input.onLogoEvent(TouchButtonEvent.Pressed, function () {
    player.change(LedSpriteProperty.Y, -1)
})
let player: game.LedSprite = null
player = game.createSprite(2, 2)
let coin = game.createSprite(randint(0, 4), randint(0, 4))
game.startCountdown(60000)
basic.forever(function () {
    if (player.isTouching(coin)) {
        game.addScore(1)
        coin.delete()
        coin = game.createSprite(randint(0, 4), randint(0, 4))
    }
    music._playDefaultBackground(music.builtInPlayableMelody(Melodies.Ringtone), music.PlaybackMode.InBackground)
    music.play(music.createSoundExpression(WaveShape.Sine, 1374, 1, 67, 0, 500, SoundExpressionEffect.None, InterpolationCurve.Linear), music.PlaybackMode.UntilDone)
    music.play(music.createSoundExpression(
    WaveShape.Sine,
    5000,
    0,
    255,
    0,
    500,
    SoundExpressionEffect.None,
    InterpolationCurve.Linear
    ), music.PlaybackMode.UntilDone)
})
