// enemy.js
const enemyTypeNormal = 0;         // 通常タイプ
const enemyTypeMove = 1;           // 動くタイプ
const enemyTypeRightMove = 2;      // 右動くタイプ
const enemyTypeLeftMove = 3;       // 左動くタイプ
const enemyTypeMax = 4;            // 敵の種類数
const enemyMotionMax = 4;          // 敵モーション最大
const enemyAnimation = [0, 1, 2, 1];  // 敵アニメーション
const enemyAnimationSpeed = 60;    // 敵アニメーション速度

let enemySpeedX;                   // 敵のXの速度
let enemySpeedY;                   // 敵のYの速度
let enemySpawnRate;                // 敵の出現レート
let enemySaveRate;                  // 敵の出現レート保存

// 敵更新
function enemyUpdate(e)
{
    // 動くタイプなら
    if (e.type == enemyTypeMove)
    {
        //敵のカウント+1
        ++e.count;
        //敵のカウント/100の余りが0なら
        if (e.count % 100 == 0)
        {
            //敵のカウントを0にして左右の移動を逆にする
            e.count = 0;
            e.vx *= -1;
        }
    }

    // アニメーション再生
    --e.animSpeed;
    if (e.animSpeed <= 0)
    {
        e.anim++;
        e.animSpeed = enemyAnimationSpeed;
        e.anim %= enemyMotionMax;

    }
    // 移動させる
    e.x += e.vx;
    e.y += e.vy;
}

// 敵描画
function enemyRender(e)
{
    spriteMatrixRender(e.img,
        e.x, e.y,
        e.img.width / 3, e.img.height / 4,
        enemyWidth, enemyHeight,
        e.animMotion[e.anim]);
}

// 敵レベル
function enemyLevel()
{
    ///////////////////////////////////////////////////////
    // ★☆★ゲーム難易度を変えよう！★☆★

    if (level == 1)
    {
        enemySpeedX = 1;
        enemySpeedY = 2;
        enemySpawnRate = 90;
    }

    ///////////////////////////////////////////////////////
    ///////////////////////////////////////////////////////
    // ★☆★[問]ゲーム難易度を変えよう！★☆★

    else if (level == 2)
    {
        enemySpeedX = 2;
        enemySpeedY = 3;
        enemySpawnRate = 80;
    }

    else if (level == 3)
    {
        enemySpeedX = 3;
        enemySpeedY = 4;
        enemySpawnRate = 60;
    }

    else if (level == 4)
    {
        enemySpeedX = 4;
        enemySpeedY = 5;
        enemySpawnRate = 50;
    }

    else if (level == 5)
    {
        enemySpeedX = 5;
        enemySpeedY = 6;
        enemySpawnRate = 40;
    }
    
    else if (level == 6)
    {
        enemySpeedX = 6;
        enemySpeedY = 7;
        enemySpawnRate = 20;
    }


    ///////////////////////////////////////////////////////
}

// 敵出現
function enemySpawn()
{
    ///////////////////////////////////////////////////////
    // ★☆★エネミーキャラの出る間隔を変えよう！★☆★

    //enemySpawnRate = 100;

    ///////////////////////////////////////////////////////
    enemySaveRate = enemySpawnRate;
    // 敵出現タイミング調整
    ++enemySpawnCount;
    if (enemySpawnCount % enemySpawnRate != 0)
    {
        return;
    }
    // 敵空き番号検索
    let i = 0;
    for (; i < enemyNum; i++)
    {
        if (enemies[i] == null)
        {
            break;
        }
    }
    if (i >= enemyNum)
    {
        return;
    }

    // 種類
    let enemyType = Math.floor(Math.random() * enemyTypeMax);
    // X座標
    let x = randomSet(0, screenSizeW - enemyWidth);
    // 画像
    let image;
    // X速度
    let speedX;
    // 敵のタイプ0
    if (enemyType == enemyTypeNormal)
    {
        image = enemyImage1;
        speedX = 0;
    }
    // 敵のタイプ1
    else if (enemyType == enemyTypeMove)
    {
        image = enemyImage1;
        speedX = 4;
    }
    ///////////////////////////////////////////////////////
    // ★☆★「左に移動する」タイプを追加しよう！★☆★

    // 敵のタイプ2
else if (enemyType == enemyTypeLeftMove)
    {
        image = enemyImage2;
        speedX = -0.5;
    }

    ///////////////////////////////////////////////////////
    ///////////////////////////////////////////////////////
    // ★☆★[問]「右に移動する」タイプを追加しよう！★☆★

    // 敵のタイプ3
else if (enemyType == enemyTypeRightMove)

    {
        image = enemyImage3;
    
        speedX = 0.5;

    }
    ///////////////////////////////////////////////////////
    if(image == null)
    {
        return;
    }
    
    // 生成
    enemyTypeSpawn(
        i,				    // 何番目
        image,			    // 敵画像
        x,				    // X位置
        0,				    // Y位置
        image.width,		// 横幅
        image.height,       // 縦幅
        speedX,             // X速度
        enemySpeedY,        // Y速度
        enemyType);         // タイプ
}