namespace SpriteKind {
    export const trap = SpriteKind.create()
}
controller.B.onEvent(ControllerButtonEvent.Pressed, function () {
    varPlayer.sayText("Ribbit!", 200, false)
})
controller.A.onEvent(ControllerButtonEvent.Pressed, function () {
    poop = sprites.createProjectileFromSprite(assets.image`Poop`, varPlayer, 0, 0)
})
let poop: Sprite = null
let varPlayer: Sprite = null
scene.setBackgroundImage(assets.image`scene-main`)
music.play(music.createSong(assets.song`Fight`), music.PlaybackMode.LoopingInBackground)
varPlayer = sprites.create(assets.image`Froggit-Sprite`, SpriteKind.Player)
varPlayer.sayText("Ribbit!", 500, false)
animation.runImageAnimation(
varPlayer,
assets.animation`Froggit-Animation-Front`,
200,
true
)
varPlayer.setStayInScreen(true)
controller.moveSprite(varPlayer)
