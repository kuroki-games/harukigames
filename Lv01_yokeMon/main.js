// main.js

//ブラウザがページを完全に読みこむまで待つ
addEventListener('load', () =>
{
	// プリロード
	preLoad();
	// 初期化
	initialize();
	// ゲームメイン
	gameMain();
});

// ゲームメイン
function gameMain()
{
	// preLoad()が終わった後に実行される
	preLoaded(() =>
	{
		// ゲームメイン更新
		gameMainUpdate();
		// ゲームメイン描画
		gameMainRender();
		// 自分自身を呼びループさせる
		requestAnimationFrame(gameMain);
	});
}

const sceneTitle = 0;      		// タイトル
const sceneGame = 1;       		// ゲーム
const sceneResult = 2;     		// リザルト

const blinkCountMax = 60;  		// 点滅カウントMAX

const playerAnimationDown = 0;			// プレイヤーアニメーション下
const playerAnimationLeft = 1;			// プレイヤーアニメーション左
const playerAnimationRight = 2;			// プレイヤーアニメーション右
const playerAnimationUp = 3;			// プレイヤーアニメーション上

const playerAnimationSpeed = 30;	// プレイヤーアニメーション速度
///////////////////////////////////////////////////////
// ★☆★エネミーキャラをたくさん出そう！★☆★

const enemyNum = 120;      			// 敵の数

///////////////////////////////////////////////////////
let bg;     						// 背景

let player; 						// プレイヤー
let playerX;						// プレイヤーX位置
let playerY;						// プレイヤーY位置
let playerWidth;					// プレイヤー横幅
let playerHeight;					// プレイヤー縦幅
let playerMotion;					// プレイヤーモーション
let playerAnim;						// プレイヤーの何番目の画像か表示するか
let playerAnimType;					// 0 待機 1 死亡
let playerAnimSpeed;				// プレイヤーアニメーション速度
let playerSaveX;					// プレイヤー保存X位置
let playerSaveY;					// プレイヤー保存Y位置

let enemyX;							// 敵X位置
let enemyY;							// 敵Y位置
let enemyWidth;						// 敵横幅
let enemyHeight;					// 敵縦幅

let scoreTextImage;					// スコアテキスト画像

let scene;  						// シーン
let score;							// スコア
let isScore;						// スコア表示するか
let blinkCount; 					// 点滅カウント
let level;							// レベル
let isGameOver;						// ゲームオーバー判定
let gameOverImage;					// ゲームオーバー画像
let gameOverY;						// ゲームオーバーY
let pointImage;						// ポイント画像

// 初期化
function initialize()
{
	// キャンバス初期化
	canvasInitialize();

	// 番号初期化
	numberInitialize();

	// 歯車初期化
	gearInitialize();

	// タイトル初期化
	titleInitialize();

	// リザルト初期化
	resultInitialize();

	// レベル初期化
	levelInitialize();

	// 敵
	enemyManagerInitialize();

	// エフェクト初期化
	effectInitialize();

	///////////////////////////////////////////////////////
	// ★☆★背景を画面に出そう！★☆★

	bg = spriteCreate('assets/bg/bg-01.jpg');

	///////////////////////////////////////////////////////
	///////////////////////////////////////////////////////
	// ★☆★プレイヤーキャラを画面に出そう！★☆★

	player = spriteCreate('assets/player-man-01.png');

	///////////////////////////////////////////////////////
	///////////////////////////////////////////////////////
	// ★☆★プレイヤーキャラの位置を変えよう！★☆★

	playerX = 296;		// X位置
	playerY = 500;		// Y位置

	///////////////////////////////////////////////////////
	///////////////////////////////////////////////////////
	// ★☆★[問]エネミーキャラの位置を変えよう！★☆★

	enemyX = 296;		// X位置
	enemyY = 100;		// Y位置

	///////////////////////////////////////////////////////

	// 生成
    enemyOneSpawn();

	// スコア文字画像
	scoreTextImage = spriteCreate('assets/score.png');

	playerWidth = 128;
	playerHeight = 128;
	playerAnim = 0;
	playerMotion = [[0, 1, 2, 1], [3, 4, 5, 3], [6, 7, 8, 6], [9, 10, 11, 10]];
	playerAnimType = playerAnimationUp;
	playerAnimSpeed = playerAnimationSpeed;
	playerSaveX = playerX;
	playerSaveY = playerY;

	enemyWidth = 128;
	enemyHeight = 128;
	scene = sceneTitle;
	score = 0;
	isScore = 0;
	blinkCount = 0;
	level = 1;
	isGameOver = false;
	pointImage = spriteCreate('assets/point.png');
	gameOverImage = spriteCreate('assets/gameOver.png')
	gameOverY = -1280;

	// カメラ初期化
	cameraInitialize(canvas.width/2,canvas.height/2);
}

// ゲームメイン更新
function gameMainUpdate()
{
	// ギア更新
	//gearUpdate();

	// FPS更新
	//fpsUpdate();

	// エフェクト更新
	effectUpdate();

	// 設定が終了するまで更新しない
	if (!hasFinishedSetting) return;

	// スコア最大上限
	if (score >= 9999) score = 9999;

	// ゲーム更新
	// タイトル
	if (scene == sceneTitle)
	{
		titleUpdate();
	}
	// ゲーム
	else if (scene == sceneGame)
	{
		// ゲームレベル
		gameLevel();

		// プレイヤー更新
		playerAnimation();

		///////////////////////////////////////////////////////
		// ★☆★プレイヤーキャラを左に動かそう！★☆★

		if (isKeyPress(keyLeftArrow))
		{
			playerX = playerX - 6;
		}

		///////////////////////////////////////////////////////
		///////////////////////////////////////////////////////
		// ★☆★[問]プレイヤーキャラを右に動かそう！★☆★

		if (isKeyPress(keyRightArrow))
		{
            playerX = playerX + 6;
		}

		if (isKeyPress(keyUpArrow))
		{
			playerY = playerY - 6;
		}

		if (isKeyPress(keyDownArrow))
		{
			playerY = playerY + 6;
		}

		///////////////////////////////////////////////////////
		// 画面外判定
		if (playerX < 0)
		{
			playerX = 0;
		}
		if (playerX > 598)
		{
			playerX = 598;
		}
	    if (playerY > 1000)
		{
			playerY = 1000;
		}
		if (playerY < 200)
        {
			playerY = 200;
		}
		enemyManagerUpdate();

		// ゲームオーバー
		if (isGameOver == true)
		{
			playerAnim = 0;
			playerAnimSpeed = playerAnimationSpeed;
			scene = sceneResult;
			sounds['assets/sound/main.mp3'].stop();
			sounds['assets/sound/gameOver.mp3'].start();
		}

	}
	// リザルト
	else if (scene == sceneResult)
	{
		if(gameOverY < 0)
		{
			gameOverY+= 88;
			if(gameOverY >= 0)
			{
				gameOverY = 0;
				return;
			}
		}
		else
		{
			resultUpdate();

			playerAnimation();
		}
	}

	// 操作更新
	inputUpdate();
}

// ゲームメイン描画
function gameMainRender()
{
	// キャンバスクリア
	canvasClear();

	// 背景描画
	spriteRenderPos(bg, 0, 0);

	// エフェクト描画
	effectRender();

	// プレイヤー描画
	spriteMatrixRender(
		player,										// 画像
		playerX, playerY,							// X位置・Y位置
		player.width / 3, player.height / 4,		// 切り取りたいサイズ
		playerWidth, playerHeight,					// 横・縦
		playerMotion[playerAnimType][playerAnim]);	// モーション・番号

	// 敵描画
	enemyManagerRender();

	// タイトル
	if (scene == sceneTitle)
	{
		titleRender();
	}
	// ゲーム
	else if (scene == sceneGame)
	{

	}
	// リザルト
	else if (scene == sceneResult)
	{
		resultRender();
	}

	// スコア描画
	scoreNumberRender();

	// レベル描画
	levelRender();
	
	// エフェクト描画
	effectRender();
	
	// ギア描画
	//gearRender();

	// FPS描画
	//fpsRender();

	// 操作があるまで描画
	waitManipulationRender();
}

// ゲームリセット
function gameReset()
{
	score = 0;
	level = 1;
	playerX = playerSaveX;
	playerY = playerSaveY;
	playerAnim = 0;
	enemyX = 330;
	enemyY = 100;
	isGameOver = false;
	gameOverY = -1280;
}

// ゲームレベル
function gameLevel()
{
	// 現在のレベル
	let currentLevel;
	currentLevel = level;

	// スコアランクS
	if (score >= scoreRankS)
	{
		level = 6;
	}
	// スコアランクA
	else if (score >= scoreRankA)
	{
		level = 5;
	}
	// スコアランクB
	else if (score >= scoreRankB)
	{
		level = 4;
	}
	// スコアランクC
	else if (score >= scoreRankC)
	{
		level = 3;
	}
	// スコアランクD
	else if (score >= scoreRankD)
	{
		level = 2;
	}
	// スコアランクE
	else if (score >= scoreRankE)
	{
		level = 1;
	}

	// レベルアップ確認
	let checkLevelUp;
	checkLevelUp = level;
	// レベルアップSE
	if (checkLevelUp > currentLevel)
	{
		sounds['assets/sound/statusHeal.mp3'].start();
	}
}

// スコア番号描画
function scoreNumberRender()
{
	// 桁取得
	let n1 = Math.floor(score / 1) % 10;    //1桁目
	let n2 = Math.floor(score / 10) % 10;   //2桁目
	let n3 = Math.floor(score / 100) % 10;  //3桁目
	let n4 = Math.floor(score / 1000) % 10; //4桁目
	///////////////////////////////////////////////////////
	// ★☆★スコアを出そう！★☆★

    spriteRenderPos(getNumber(n1), 320, 0);
	spriteRenderPos(getNumber(n2), 256, 0);
	spriteRenderPos(getNumber(n3), 192, 0);
	spriteRenderPos(getNumber(n4), 128, 0);

	///////////////////////////////////////////////////////

	// スコアテキスト描画
	spriteRenderPos(scoreTextImage, 0, 0);
}

// プレイヤーアニメーション
function playerAnimation()
{
	// アニメーション速度調整
	--playerAnimSpeed;
	// ゲームオーバーではない時
	if (isGameOver == false)
	{
		// 待機モーション
		if (playerAnimSpeed <= 0)
		{
			playerAnim++;
			playerAnimSpeed = 30;
			playerAnim %= 4;
		}
	}
}

// 点滅更新
function blinkUpdate()
{
	// カウントを増やす
	blinkCount++;
	// カウントが60以上になると0にする
	if (blinkCount > blinkCountMax) blinkCount = 0;
}

// プレイヤー当たり判定
function isHitPlayer(x, y, width, height)
{
	// プレイヤーと敵の当たり判定
	if (rectAngleHit(playerX, playerY, playerWidth / 2, playerHeight,
		x, y, width, height))
	{
		return true;
	}
}

// 敵1体目
function enemyOneSpawn()
{
	// 生成
	enemyTypeSpawn(
		0,					// 何番目
		enemyImage1,		// 敵画像
		enemyX,				// X位置
		enemyY,				// Y位置
        enemyImage1.width,	// 横幅
        enemyImage1.height, // 縦幅
		0,         			// X速度
		enemySpeedY,    	// Y速度
		enemyTypeNormal);   // タイプ
}