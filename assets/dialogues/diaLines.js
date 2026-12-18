window.DIALOGUE_LINES = window.DIALOGUE_LINES || {};

DIALOGUE_LINES.opening = [
    { name: "塚越", img: "mitsuhiro/mitsuhiro_calm", lines: [{segments: [{text: "うーん................................................."}], event: [{type: "diaToggle"},{type: "flag", id: "dialog"}]}]},
    { name: " ", img: "none", lines: [{segments: [{text: " "}], event: [{type: "flag", id: "wait"},{type: "diaToggle"},{type: "face", dir: "left"},{ type: "camera", gridX: 6, gridY: 18, duration: 1.5, nextOnEnd: false }], autoNext: true, dialogueAutoNext: true, wait: 2500}]},
    { name: " ", img: "none", lines: [{segments: [{text: " "}], event: [{type: "face", dir: "up"},{type: "camera", gridX: 11, gridY: 13, duration: 1.5, nextOnEnd: false}], autoNext: true, dialogueAutoNext: true, wait: 2500}]},
    { name: " ", img: "none", lines: [{segments: [{text: " "}], event: [{type: "face", dir: "right"},{type: "camera", gridX: 16, gridY: 18, duration: 1.5, nextOnEnd: false}], autoNext: true, dialogueAutoNext: true, wait: 2500}]},
    { name: " ", img: "none", lines: [{segments: [{text: " "}], event: [{type: "face", dir: "down"},{type: "camera", target: "player", duration: 1.5, nextOnEnd: false }], autoNext: true, dialogueAutoNext: true, wait: 1500}]},
    { name: "塚越", img: "mitsuhiro/mitsuhiro_surprised", lines: [{segments: [{text: "は！？どこやここ！？"}], event: [{type: "diaToggle"},{type: "flag", id: "dialog"}]}]},
    { name: "塚越", img: "mitsuhiro/mitsuhiro_surprised", lines: [{segments: [{text: "俺は確か...化学室で明日の授業のために蒸留水を作っとったはずやろ！？"}]}]},
    { name: "塚越", img: "mitsuhiro/mitsuhiro_surprised", lines: [{segments: [{text: "なのになんでこんなとこにおるんや！？　わっけわからんわぁ..."}]}]},
    { name: "塚越", img: "none",lines: [{segments: [{text: "仕方ねぇか...ここを出る出口があるかもしれんし..."}], event: [{type: "face", dir: "up"}]},
                                        {segments: [{text: "くっそ...進んでみるしかないか..."}]}]},
    { name: " ", img: "none", lines: [{segments: [{text: " "}], event: [{type: "diaToggle"},{type: "flag", id: "searching"}]}]}
];

DIALOGUE_LINES.letter01 = [
    { name: " ", img: "none", lines: [{segments: [{text: "手紙が落ちている。"}], event: [{type: "diaToggle"},{type: "flag", id: "dialog"}]}]},
    { name: " ", img: "none", lines: [{segments: [{text: "昔々、ある高校に□□という一人の化学教員がおりました。"}]},
                                      {segments: [{text: "彼はサッカー部の顧問でもあり、非常に忙しい日々を過ごしておりました。"}]}]},
    { name: " ", img: "none", lines: [{segments: [{text: "しかし、彼は諸事情により教員の道を退く事になりました。"}]}]},
    { name: " ", img: "none", lines: [{segments: [{text: "□□にとって'アレ'の存在はとても大切なものでした。"}]},
                                      {segments: [{text: "しかし、それに思いを馳せる前に舞台が崩壊してしまったのです。"}]}]},
    { name: " ", img: "none", lines: [{segments: [{text: "授業をする時間も、部活で喝を入れる時間も、職員室で仕事をする時間も、"}]}]},
    { name: " ", img: "none", lines: [{segments: [{text: "全てはイオンの如く溶けてなくなってしまったのです。"}]}]},
    { name: " ", img: "none", lines: [{segments: [{text: "手紙は破られていてこれ以上読めそうにない..."}]}]},
    { name: "塚越", img: "mitsuhiro/mitsuhiro_calm", lines: [{segments: [{text: "なんじゃあこりゃ？"}]},
                                                              {segments: [{text: "どっかの化学教員が退職した話か？"}]}]},
    { name: "塚越", img: "mitsuhiro/mitsuhiro_calm", lines: [{segments: [{text: "一瞬俺の話かと思ったんやけど...俺は化学教員続けとるしな..."}]}]},
    { name: "塚越", img: "mitsuhiro/mitsuhiro_calm", lines: [{segments: [{text: "でも何か...何か引っかかるんよなぁ..."}]}]},
    { name: " ", img: "none", lines: [{segments: [{text: " "}], event: [{type: "diaToggle"},{type: "flag", id: "searching"}]}]}
]

DIALOGUE_LINES.letter02 = [
    { name: " ", img: "none", lines: [{segments: [{text: "手紙が落ちている。"}], event: [{type: "diaToggle"},{type: "flag", id: "dialog"}]}]},
    { name: " ", img: "none", lines: [{segments: [{text: "報告書：　隘ｿ螟ｧ蟇ｺ高校で発生したデスゲーム事件概要"}]}]},
    { name: " ", img: "none", lines: [{segments: [{text: "2028年3月28日未明、複数の高校職員が校門付近で倒れているのが発見された。"}]}]},
    { name: " ", img: "none", lines: [{segments: [{text: "いずれも軽症で目立った外傷は無いがひどい錯乱状態であり、"}]},
                                      {segments: [{text: "「俺は退職させられたんだ」といった供述をしている。"}]}]},
    { name: " ", img: "none", lines: [{segments: [{text: "警察は集団洗脳の線で捜査を進めている。"}]}]},
    { name: " ", img: "none", lines: [{segments: [{text: " "}], event: [{type: "diaToggle"},{type: "flag", id: "searching"}]}]}
]

DIALOGUE_LINES.glass_rod = [
    { name: "  ", img: "none", lines: [{segments: [{text: "ガラス棒", class: "yellow"},{text: "を手に入れた！"}], event: [{type: "diaToggle"},{type: "flag", id: "dialog"}]}]},
    { name: "塚越", img: "none", lines: [{segments: [{text: "塚越はガラス棒を装備した。"}], event: [{type: "removeObj", id: "weapon_glass_rod"}]}]},
    { name: "塚越", img: "mitsuhiro/mitsuhiro_calm", lines: [{segments: [{text: "なんでこんなところに化学室のガラス棒があるんや？"}]}]},
    { name: "塚越", img: "mitsuhiro/mitsuhiro_calm", lines: [{segments: [{text: "そもそもここはいったい...なんやんや...？"}]}]},
    { name: " ", img: "none", lines: [{segments: [{text: " "}], event: [{type: "diaToggle"},{type: "shake", intensity: 40, duration: 100, speed: 90},{type: "flag", id: "wait"}], autoNext: true, dialogueAutoNext: true, wait: 2000}]},
    { name: "塚越", img: "mitsuhiro/mitsuhiro_surprised", lines: [{segments: [{text: "うわぁぁぁぁ！？いったい何が起こっとるんや！？！？"}], event: [{type: "diaToggle"},{type: "flag", id: "dialog"}]}]},
    { name: "塚越", img: "none", lines: [{segments: [{text: " "}], event: [{type: "diaToggle"},{type: "flag", id: "wait"},{type: "face", dir: "left"},{type: "camera", gridX: 13, gridY: 5, duration: 2.0, nextOnEnd: false}], autoNext: true, dialogueAutoNext: true, wait: 2000}]},
    { name: " ", img: "none", lines: [{segments: [{text: " "}], event: [{type: "showImage", id: "shark", src: "assets/stages/monoDream/shark.png", gridX: 13, gridY: 5, width: 160, height: 160, offsetY: 0}], autoNext: true, dialogueAutoNext: true, wait: 300}]},
    { name: " ", img: "none", lines: [{segments: [{text: " "}], event: [{type: "battle"}]}]}
]