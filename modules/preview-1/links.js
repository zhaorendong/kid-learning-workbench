/* ==========================================================================
   预习链接清单
   --------------------------------------------------------------------------
   ★ 由 _build/add_link.py 维护，请勿手改（手改会在下次运行脚本时被覆盖）。
     加一条：python _build/add_link.py "<链接>" --title "第2课" --subject 数学 --upload
     列出来：python _build/add_link.py --list
     删一条：python _build/add_link.py --del "<链接>"

   ★ 为什么清单要预生成（和 videos.js 同理）：
     纯静态页面列不了目录，且家长端页面也能增删（存在浏览器 localStorage），
     两边合并时**以本清单为骨架**，家长端加的排在后面，按 URL 归一化去重。

   ★ 格式：下面的对象是**合法 JSON**（键名带双引号），和 videos.js 保持一致 ——
     这样 add_link.py 能直接 json.loads 读写，不需要做 JS 字面量解析
     （试过用正则转换，中文引号/转义字符会把它搞坏，不可靠）。

   字段：
     url       必填。完整的 https:// 链接
     title     显示标题，如"第1课 · 认识数字"
     subject   学科（用于配色），默认"综合"
     note      备注（可选），显示在标题下面
     addedAt   加入日期 YYYY-MM-DD，用于倒序排列（新的在上面）
   ========================================================================== */

window.XYB_LINKS = {
  "generatedAt": "2026-12-17",
  "note": "由 _build/add_link.py 生成。家长端也能临时加，加的只存在本机浏览器里。",
  "items": [
    {
      "url": "https://t.vdyoo.com/osYTG8b",
      "title": "句型卡 · 预习内容",
      "subject": "英语",
      "note": "句型表达 + 录音跟读（11月7日生成，与跟读卡同课配套）",
      "addedAt": "2026-09-25"
    },
    {
      "url": "https://t.vdyoo.com/KaZrnJb",
      "title": "跟读卡 · 预习内容",
      "subject": "英语",
      "note": "本周预习任务（11月7日生成，带录音跟读）；上课时间冲突可私信老师调整",
      "addedAt": "2026-09-26"
    },
    {
      "url": "https://t.vdyoo.com/nkzpW9e",
      "title": "U6 · 预习内容",
      "subject": "英语",
      "note": "In The Classroom 单元预习任务（11月7日 v3 版）",
      "addedAt": "2026-09-27"
    },
    {
      "url": "https://t.vdyoo.com/3qa3f0q",
      "title": "Toys · 预习内容",
      "subject": "英语",
      "note": "11月5日更新的预习任务（Toys 单元）",
      "addedAt": "2026-09-28"
    },
    {
      "url": "https://t.vdyoo.com/sUkXQH8",
      "title": "第4课 · 预习内容",
      "subject": "英语",
      "note": "U4 预习页（老师 9 月底发的）",
      "addedAt": "2026-09-29"
    },
    {
      "url": "https://5f7f8b2c756241eca6a087898a41a71c.app.workbuddy.link/",
      "title": "第3课 · 预习内容",
      "subject": "英语",
      "note": "今晚睡前抽空完成预习链接；上课时间如需调整，给老师留言",
      "addedAt": "2026-09-30"
    },
    {
      "url": "https://c18f72947a7248b1bf99a300bb649984.app.workbuddy.link/",
      "title": "第2课 · 预习内容",
      "subject": "英语",
      "note": "建议课前刷两遍，重点听读、跟读，提前熟悉发音，上课更敢开口 💪",
      "addedAt": "2026-10-01"
    },
    {
      "url": "https://156550dbbaf9431d862e2cd5f8c8d4df.app.workbuddy.link/",
      "title": "第1课 · 预习内容",
      "subject": "综合",
      "note": "为了小宝能提前熟悉课程内容，我做了第一节课的预习链接。",
      "addedAt": "2026-10-02"
    },
    {
      "url": "https://t.vdyoo.com/Cg1XvWf",
      "title": "Food 食物单元 · 预习内容",
      "subject": "英语",
      "note": "食物单词 + What do you want? 句型 + oa/ow 自拼（11月19日生成）",
      "addedAt": "2026-09-24"
    },
    {
      "url": "https://t.vdyoo.com/r8yFzs4",
      "title": "W10 · 预习内容",
      "subject": "英语",
      "note": "Drinks 饮料单元（11月19日 v2 版）：饮料单词 + Do you want...? 句型 + oo 自拼两种读音",
      "addedAt": "2026-09-23"
    },
    {
      "url": "https://t.vdyoo.com/OPWFvQe",
      "title": "Clothes 衣服单元 · 预习内容",
      "subject": "英语",
      "note": "衣服鞋子单词 + Put on your... 穿衣句型 + ui/ue 自拼（11月19日生成）",
      "addedAt": "2026-09-22"
    }
  ]
};
