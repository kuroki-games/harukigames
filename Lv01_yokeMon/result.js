// result.js
const scoreRankS = 10;     		// スコアランクS
const scoreRankA = 8;     		// スコアランクA
const scoreRankB = 6;     		// スコアランクB
const scoreRankC = 4;     		// スコアランクC
const scoreRankD = 2;     		// スコアランクD
const scoreRankE = 1;     		// スコアランクE


let scoreRankSImage;		    // スコアランクS画像
let scoreRankAImage;		    // スコアランクA画像
let scoreRankBImage;		    // スコアランクB画像
let scoreRankCImage;		    // スコアランクC画像
let scoreRankDImage;		    // スコアランクD画像
let scoreRankEImage;		    // スコアランクE画像
let pushSpaceKeyImage;          // pushSpaceKey画像

// リザルト初期化
function resultInitialize()
{
    // スコアランク画像初期化
    scoreRankSImage = spriteCreate('assets/scoreRank/rankS.png');
    scoreRankAImage = spriteCreate('assets/scoreRank/rankA.png');
    scoreRankBImage = spriteCreate('assets/scoreRank/rankB.png');
    scoreRankCImage = spriteCreate('assets/scoreRank/rankC.png');
    scoreRankDImage = spriteCreate('assets/scoreRank/rankD.png');
    scoreRankEImage = spriteCreate('assets/scoreRank/rankE.png');
    // pushSpaceKey画像初期化
    pushSpaceKeyImage = spriteCreate('assets/pushSpaceKey.png');
}

// リザルト更新
function resultUpdate()
{
    // 点滅更新
    blinkUpdate();

    if (navigator.userAgent.match(/(iPhone|iPad|iPod|Android)/i))
    {
        // スマホ・タブレット（iOS・Android）の場合の処理を記述
        // 画像タッチ
        if (touchScreen(screenSizeW, screenSizeH) && inputIsTap)
        {
            gameReset();

            levelReset();

            enemyManagerReset();

            blinkCount = 0;
            scene = sceneTitle;
        }
    }
    else
    {
        // スペースキー
        if (isKeyPush(keySpace))
        {
            gameReset();

            levelReset();

            enemyManagerReset();

            blinkCount = 0;
            scene = sceneTitle;
        }
    }
}

// リザルト描画
function resultRender()
{
    let s;
    s = scoreRankEImage;

    ///////////////////////////////////////////////////////
    // ★☆★ランクの種類を増やそう！★☆★

    if (score >= scoreRankS)
    {
       s = scoreRankSImage;
    }

    else if (score >= scoreRankA)
    {
        s = scoreRankAImage;
    }
    ///////////////////////////////////////////////////////
    ///////////////////////////////////////////////////////
    // ★☆★[問]ランクB、C、Dを追加しよう！★☆★

    else if  (score >= scoreRankB)
    {
        s = scoreRankBImage;
    }

    else if (score >= scoreRankC)
    {
        s = scoreRankCImage;
    }

    else if (score >= scoreRankD)
    {
        s = scoreRankDImage;
    }
    

    ////////////////////////////////////////////////////////

    spriteRenderPos(s, screenSizeW / 2 - 173, screenSizeH / 2 - 100);

    if(navigator.userAgent.match(/(iPhone|iPad|iPod|Android)/i))
    {
        if (blinkCount < 30) spriteRenderPos(startImage, screenSizeW / 2 - 300, screenSizeH / 2 + 100);
    }
    else
    {
        if (blinkCount < 30) spriteRenderPos(pushSpaceKeyImage, screenSizeW / 2 - 300, screenSizeH / 2 + 100);
    }
}