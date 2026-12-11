const openFoodBtn = document.querySelector('.food_btn');
const closePanelBtn = document.getElementById('close_panel_btn');
const foodPanel = document.getElementById('food_panel');
const speechBubble = document.getElementById('speech_bubble');
const speechText = document.querySelector('.speech_text');
const activeBar = document.querySelector('.active_bar');
const foodItems = document.querySelectorAll('.food_item');

//初期の満腹度
let hunger = 20;
let speechTimer = null;
//食材ごとの回復量とセリフ
const foodConfig = {
    'ジャガイモ':{recover:20,message:'おいしい！'},
    'トマト':{recover:20,message:'すっごくおいしい！'}
};
//食材の在庫数
const foodStock = {
    'ジャガイモ':2,
    'トマト':2
};
//食材ごとの在庫表示
const foodCountElements = {
    'ジャガイモ':document.getElementById('potato_count'),
    'トマト':document.getElementById('tomato_count')
};

//ご飯をあげるボタンでパネルを開く
openFoodBtn.addEventListener('click',() => {
    foodPanel.classList.add('open');
});
//バツボタンでパネルを閉じる
closePanelBtn.addEventListener('click',() => {
    foodPanel.classList.remove('open');
});

//食材をクリックした時
foodItems.forEach(item => {
    item.addEventListener('click',() => {
        //クリックした食材の名前を取得
        const foodName = item.querySelector('.food_name').textContent;
        //食材の情報を取得
        const config = foodConfig[foodName];
        if(!config) return;
        //在庫がない場合
        if(foodStock[foodName] <= 0){
            alert('この食材はもうないよ');
            return;
        }
        //満腹度を増やす(最大100)
        hunger = Math.min(hunger + config.recover,100);
        //ゲージを更新
        activeBar.style.width = hunger + '%';
        //在庫を1減らす
        foodStock[foodName]--;
        //在庫状況を更新
        foodCountElements[foodName].textContent = foodStock[foodName];
        //食材パネルを閉じる
        foodPanel.classList.remove('open');
        //キャラクターのセリフ設定
        speechText.textContent = config.message;
        //吹き出しを表示
        speechBubble.classList.add('show');
        //3秒後に吹き出しを消す
        clearTimeout(speechTimer);
        speechTimer = setTimeout(() => {
            speechBubble.classList.remove('show');
        },1000);
    });
});