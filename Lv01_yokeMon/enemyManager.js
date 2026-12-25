// enemyManager.js
let enemies = [];                // 敵を入れる配列
let enemyImage1;                 // 敵の画像
let enemyImage2;                 // 敵の画像2
let enemyImage3;                 // 敵の画像3
let enemySpawnCount;             // 敵出現カウント

// 敵マネージャー初期化
function enemyManagerInitialize()
{
    // 敵を全て空きの状態にする
    let i = 0;
    for (; i < enemyNum; i++)
    {
        enemies[i] = null;
    }
    // 敵の画像読み込み
    ///////////////////////////////////////////////////////
	// ★☆★[問]エネミーキャラを画面に出そう！★☆★

    enemyImage1 = spriteCreate('assets/enemy-01-01.png');

    ///////////////////////////////////////////////////////    
    enemyImage2 = spriteCreate('assets/enemy-01-02.png');
    enemyImage3 = spriteCreate('assets/enemy-01-03.png');
    enemySpawnCount = 0;
    enemySpeedX = 1;
    enemySpeedY = 2;
}

// 敵マネージャー更新
function enemyManagerUpdate()
{
    // 敵レベル
    enemyLevel();

    // 敵出現
    if(enemyNum != 1)enemySpawn();

    let i = 0;
    for (; i < enemyNum; i++)
    {
        // 敵が空きではない場合
        if (enemies[i] != null)
        {
            // プレイヤーとの当たり判定
            if (enemies[i].isHitPlayer(enemies[i].x, enemies[i].y, enemyWidth / 2, enemyHeight))
            {
                isGameOver = true;
            }
            // 敵更新
            enemyUpdate(enemies[i]);
            // 画面外に出たら
            if (enemies[i].y > screenSizeH)
            {
                // エフェクト発生
                effectSet(pointImage, playerX+playerWidth/4, playerY - playerHeight/2, 64, 64, effectScore);
                sounds['assets/sound/get.mp3'].start();
                // スコア加算
                score++;
                // 敵を空きにする
                enemies[i] = null;
            }
        }
    }
    // 敵ソート
    enemySort();
}

// 敵マネージャー描画
function enemyManagerRender()
{
    let i = 0;
    for (; i < enemyNum; i++)
    {
        // 敵が空きではない場合
        if (enemies[i] != null)
        {
            // 敵描画
            enemyRender(enemies[i]);
        }
    }
}

function enemySort()
{
    // ソート
    for (let i = 0; i < enemyNum; ++i)
    {
        for (let j = i + 1; j < enemyNum; ++j)
        {
            if (enemies[i] == null || enemies[j] == null) continue;

            if (enemies[i].y > enemies[j].y)
            {
                // お互いのデータを入れ替える
                let tmp;
                tmp = enemies[i];
                enemies[i] = enemies[j];
                enemies[j] = tmp;
            }
        }
    }
}

// 敵マネージャーリセット
function enemyManagerReset()
{
    enemySpeed = 2;
    enemySpawnRate = enemySaveRate;
    enemySpawnCount = 0;
    let i = 0;
    for (; i < enemyNum; i++)
    {
        // 敵が空きではない場合
        if (enemies[i] != null)
        {
            enemies[i] = null;
        }
    }
    enemyOneSpawn();
}

// 敵のタイプ指定して出現
function enemyTypeSpawn(num, image, x, y, width, height, vx, vy, type)
{
    enemies[num] = new Object();
    enemies[num].img = image;
    enemies[num].x = x;
    enemies[num].y = y;
    enemies[num].vx = vx;
    enemies[num].vy = vy;
    enemies[num].width = width;
    enemies[num].height = height;
    enemies[num].anim = 0;
    enemies[num].animMotion = enemyAnimation;
    enemies[num].animSpeed = enemyAnimationSpeed;
    enemies[num].type = type;
    enemies[num].count = 0;
    enemies[num].isHitPlayer = isHitPlayer;
}