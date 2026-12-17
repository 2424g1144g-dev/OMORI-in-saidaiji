window.CHARACTERS = {
    tsukagoe: {
        id: "tsukagoe",
        name: "塚越",
        title: "化学教員",
        level: 1,
        exp: 0,
        nextExp: 15,
        hp: 33,
        maxHp: 33,
        mp: 20,
        maxMp: 20,
        emotion: "neutral",
        baseStats: {
            atk: 5,
            def: 3,
            spd: 2,
            luck: 1,
        },
        equip: {
            weapon: null, // 例: { id: "glass_rod", name: "ガラス棒", atk: 4, ... }
            charm: null,
        },
        learnedSkills: ["ガード", "喝をいれる"],
        equippedSkills: ["ガード", "喝をいれる", null, null],
    }
}

// パーティ全体の共有データ（所持金・持ち物・現在のパーティメンバー順）
window.PARTY = {
    members: ["tsukagoshi"], // 先頭が操作キャラ
    money: 0,                 // 所持金（夢の世界の通貨）
    weapons: [],              // 持っている武器一覧
    charms: [],               // 持っているアクセサリー一覧
    items: [],                // 消費アイテム（実験用ゼリー、蒸留水など）
};

function stateUpdate() {
    //tsukagoeのステータスを更新
    const tHp = document.getElementById("tsukagoe-hp");
    const tMaxHp = document.getElementById("tsukagoe-maxHp");
    tHp.textContent = CHARACTERS.tsukagoe.hp;
    tMaxHp.textContent = CHARACTERS.tsukagoe.maxHp;
    const tMp = document.getElementById("tsukagoe-mp");
    const tMaxMp = document.getElementById("tsukagoe-maxMp");
    tMp.textContent = CHARACTERS.tsukagoe.mp;
    tMaxMp.textContent = CHARACTERS.tsukagoe.maxMp;
    const tLevel = document.getElementById("tsukagoe-level");
    tLevel.textContent = CHARACTERS.tsukagoe.level;
}
stateUpdate();