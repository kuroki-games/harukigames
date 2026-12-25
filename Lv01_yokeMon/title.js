// title.js

let logo;			          // ロゴ
let startImage;               // スタート画像

// タイトル初期化
function titleInitialize()
{
    scene = sceneTitle;
    logo = spriteCreate('assets/logo.png');
    startImage = spriteCreate('assets/pushSpaceKey.png');
    if(navigator.userAgent.match(/(iPhone|iPad|iPod|Android)/i))
    {
        startImage = spriteCreate('assets/tap.png');
    }
}

// タイトル更新
function titleUpdate()
{
    // 点滅更新
    blinkUpdate();

    if (navigator.userAgent.match(/(iPhone|iPad|iPod|Android)/i))
    {
        // スマホ・タブレット（iOS・Android）の場合の処理を記述
        if (touchScreen(screenSizeW, screenSizeH) && inputIsTap)
        {
            blinkCount = 0;
            scene = sceneGame;
            sounds['assets/sound/main.mp3'].loop();
        }
    }
    else
    {
        // PCの場合の処理を記述
        // スペースキー
        if (isKeyPush(keySpace))
        {
            blinkCount = 0;
            scene = sceneGame;
            sounds['assets/sound/main.mp3'].loop();
        }
    }
}

// タイトル描画
function titleRender()
{
    // ロゴ描画
    spriteRenderPos(logo, screenSizeW / 2 - 330, screenSizeH / 2 - 180);
    
    if (blinkCount < 30) spriteRenderPos(startImage, screenSizeW / 2 - 300, screenSizeH / 2 + 100);
}