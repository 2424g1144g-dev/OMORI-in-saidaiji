window.SKILLS = {
    guard: {
        id: "guard",
        name: "ガード",
        cost: 0,
        desc: "１ターンの間、防御力を上昇させる。"
    },
    encourage: {
        id: "encourage",
        name: "喝をいれる",
        cost: 6,
        desc: "味方単体の攻撃力を上昇させる。"
    }
}

const MAX_EQUIPPED_SKILLS = 4;

// キャラクターに新しいスキルを習得させる
window.learnSkill = function(charId, skillId) {
    const ch = window.CHARACTERS[charId];
    if (!ch || !window.SKILLS[skillId]) return false;

    if (!ch.learnedSkills.includes(skillId)) {
        ch.learnedSkills.push(skillId);

        // 4スロットに空きがあれば、覚えたついでに自動セットする
        const emptySlot = ch.equippedSkills.findIndex(s => s === null);
        if (emptySlot !== -1) {
            ch.equippedSkills[emptySlot] = skillId;
        } else if (ch.equippedSkills.length < MAX_EQUIPPED_SKILLS) {
            ch.equippedSkills.push(skillId);
        }
        return true;
    }
    return false;
};

// スロット（0〜3）にスキルをセット・付け替えする
// skillId に null を渡すと「はずす」処理になる
window.equipSkill = function(charId, slotIndex, skillId) {
    const ch = window.CHARACTERS[charId];
    if (!ch) return false;
    if (slotIndex < 0 || slotIndex >= MAX_EQUIPPED_SKILLS) return false;

    // 配列の長さが4未満なら null で埋めて4スロット固定にしておく
    while (ch.equippedSkills.length < MAX_EQUIPPED_SKILLS) {
        ch.equippedSkills.push(null);
    }

    // はずす場合
    if (skillId === null) {
        ch.equippedSkills[slotIndex] = null;
        return true;
    }

    // 覚えていないスキルはセット不可
    if (!ch.learnedSkills.includes(skillId)) return false;

    // すでに別のスロットに同じスキルがあれば、場所を入れ替える（重複防止）
    const existingIndex = ch.equippedSkills.indexOf(skillId);
    if (existingIndex !== -1 && existingIndex !== slotIndex) {
        const currentSkill = ch.equippedSkills[slotIndex];
        ch.equippedSkills[existingIndex] = currentSkill;
    }

    ch.equippedSkills[slotIndex] = skillId;
    return true;
};