// gear.js
const gearRotateMax = 360;
let gear;					// 歯車
let gearRotate;				// 歯車角度

// ギア初期化
function gearInitialize()
{
	gear = spriteCreate('assets/gear.png');
	gearRotate = 0;
}

// ギア更新
function gearUpdate()
{
	// 360度を超えたら0度にする
	if (gearRotate++ > gearRotateMax)
	{
		gearRotate = 0;
	}
}

// ギア描画
function gearRender()
{
	spriteRotateRender(gear, 670, 0, gearRotate);
}