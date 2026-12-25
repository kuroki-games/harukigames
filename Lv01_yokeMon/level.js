// level.js

let levelImage = new Array(6);	// レベル画像

// レベル初期化
function levelInitialize()
{
	// レベル画像初期化
	let i = 1;
	for (; i <= 6; i++)
	{
		levelImage[i] = spriteCreate('assets/level/level' + i + '.png');
	}
}

// レベルリセット
function levelReset()
{

}

// レベル描画
function levelRender()
{
	let i = 1;
	for (; i <= 10; i++)
	{
		if (i == level)
		{
			i = level;
			break;
		}
	}
	spriteRenderPos(levelImage[i], 592, 0);
}