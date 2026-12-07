// Exact word and sentence prompts transcribed in past_papers.md.
// Answer keys are the printed keys in that file.
const VISUAL_PAPER_BANK = {
  papers: ["H11003", "H10902", "H10901"],
  answerKeys: {
    H11003: {
      listening1: ["false", "true", "true", "false", "false"],
      listening2: ["C", "A", "C", "B", "C"],
      listening3: ["E", "F", "A", "B", "D"],
      reading1: ["false", "true", "true", "true", "false"],
      reading2: ["B", "A", "F", "C", "D"]
    },
    H10902: {
      listening1: ["false", "false", "false", "true", "true"],
      listening2: ["B", "A", "C", "A", "B"],
      listening3: ["E", "F", "D", "B", "A"],
      reading1: ["false", "true", "false", "true", "true"],
      reading2: ["A", "B", "F", "C", "D"]
    },
    H10901: {
      listening1: ["true", "false", "false", "false", "true"],
      listening2: ["A", "A", "C", "A", "C"],
      listening3: ["D", "B", "A", "E", "F"],
      reading1: ["true", "true", "false", "false", "true"],
      reading2: ["D", "F", "C", "A", "B"]
    }
  },
  readingWords: {
    H11003: ["听", "米饭", "高兴", "九点", "学习"],
    H10902: ["水", "读", "工作", "睡觉", "椅子"],
    H10901: ["写", "听", "菜", "他", "狗"]
  },
  readingSentences: {
    H11003: [
      {prompt:"李老师在打电话呢。", imageWord:"打电话"},
      {prompt:"家里有很多苹果。", imageWord:"苹果"},
      {prompt:"我们去前面那个饭馆儿吃饭，怎么样？", imageWord:"饭店"},
      {prompt:"我和女儿都爱看电影。", imageWord:"电影"},
      {prompt:"不客气，王先生，请坐。", imageWord:"坐"}
    ],
    H10902: [
      {prompt:"这些都是张小姐的。", imageWord:"小姐"},
      {prompt:"没关系，不会做没关系。", imageWord:"做"},
      {prompt:"10 月前我回来，再见。", imageWord:"回来"},
      {prompt:"对不起，今天天气太热了。", imageWord:"天气"},
      {prompt:"妈妈，我不爱吃这个菜。", imageWord:"菜"}
    ],
    H10901: [
      {prompt:"你好，我能吃一块儿吗？", imageWord:"吃"},
      {prompt:"她们在买衣服呢。", imageWord:"衣服"},
      {prompt:"天气太热了，多吃些水果。", imageWord:"水果"},
      {prompt:"来，我们看看里面是什么东西。", imageWord:"东西"},
      {prompt:"喂，你睡觉了吗？", imageWord:"睡觉"}
    ]
  }
};
